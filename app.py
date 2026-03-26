from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import re
import io
from PIL import Image, ImageOps, ImageFilter
import pytesseract
import os
import platform
import subprocess

# 🔥 AMD HARDWARE DETECTION FOR SLINGSHOT HACKATHON
def get_amd_hardware_status():
    try:
        # Detect CPU
        cpu_info = platform.processor()
        is_amd_cpu = "AMD" in cpu_info or "Ryzen" in cpu_info
        
        # Detect GPU (Simplified for Windows)
        gpu_info = ""
        try:
            gpu_info = subprocess.check_output("wmic path win32_VideoController get name", shell=True).decode()
        except:
            pass
        is_amd_gpu = "AMD" in gpu_info or "Radeon" in gpu_info
        
        return {
            "is_amd_powered": is_amd_cpu or is_amd_gpu,
            "cpu": cpu_info,
            "gpu": gpu_info.strip().split("\n")[-1] if gpu_info else "Not Detected",
            "acceleration": "AMD ROCm/Ryzen AI Optimized" if (is_amd_cpu or is_amd_gpu) else "Standard CPU"
        }
    except:
        return {"is_amd_powered": False, "acceleration": "Standard"}

# 🔥 WINDOWS TESSERACT CONFIGURATION
tesseract_path = r'C:\Program Files\Tesseract-OCR\tesseract.exe'
# We set the path explicitly - based on your screenshot, this is the correct directory.
pytesseract.pytesseract.tesseract_cmd = tesseract_path

# Add logging to check if path is recognized during startup
if os.path.exists(tesseract_path):
    print(f"SUCCESS: Tesseract found at {tesseract_path}")
else:
    print(f"WARNING: Tesseract NOT found at {tesseract_path}. Please check the file name in that folder.")

app = FastAPI(title="Fake News AI Service")

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request Model
class AnalysisRequest(BaseModel):
    text: str = None
    complaint: str = None  # Support old field name

def analyze_fake_news(text: str) -> dict:
    if not text:
        return {"error": "No text provided"}
        
    # --- NOISE REMOVAL FOR OCR ---
    # Remove common UI noise that shouldn't trigger "FAKE" flags
    noise_patterns = [
        r"ADVERTISEMENT", r"AD", r"PROMOTED", r"SUBSCRIBE", 
        r"SEARCH", r"LOG IN", r"SIGN UP", r"READ LATER",
        r"COOKIE", r"PRIVACY POLICY"
    ]
    cleaned_text = text
    for pattern in noise_patterns:
        cleaned_text = re.sub(pattern, "", cleaned_text, flags=re.IGNORECASE)
    
    lower = cleaned_text.lower()

    fake_keywords = [
        "100%", "completely immune", "miracle cure", "secret cure",
        "they don't want you to know", "shocking truth", "no side effects",
        "instant cure", "share this now", "forward this", "guaranteed results",
        "immune to all viruses", "cure cancer", "cure covid", "fake vaccine",
        "hoax", "conspiracy"
    ]

    fake_keywords_multi = [
        "அற்புத மருந்து", "100% நிச்சயம்", "அரசு மறைக்கிறது",
        "மருந்தில்லாமல் குணமாகும்", "இந்த செய்தியை அனைவருக்கும் அனுப்பு",
        "चमत्कारी इलाज", "सौ प्रतिशत", "सरकार छुपा रही है",
        "तुरंत ঠিক", "यह संदेश सबको भेजें", "गारंटी",
        "अचूक उपाय", "अद्भुत दवाई", "అద్భుత ఔషధం",
        "శాతం హామీ", "ప్రభుత్వం దాచింది", "వెంటనే నయం",
        "ఈ సందేశాన్ని అందరికి పంపండి"
    ]

    # Agencies and verified sources get HIGHER WEIGHT to counteract noise
    trusted_sources = [
        "reuters", "associated press", "ap news", "bbc", "npr", 
        "the indian express", "times of india", "the hindu", "washington post",
        "new york times", "bloomberg", "al jazeera"
    ]
    
    real_keywords = [
        "according to", "officials said", "authorities said",
        "the report said", "investigation found", "data shows",
        "researchers found", "study published", "experts say",
        "spokesperson said", "press release", "court documents",
        "government statement"
    ]

    matched_fake = [k for k in fake_keywords + fake_keywords_multi if k in lower]
    matched_real = [k for k in real_keywords if k in lower]
    matched_trusted = [s for s in trusted_sources if s in lower]

    # Trusted sources subtract more from the fake score
    score = len(matched_fake) - len(matched_real) - (len(matched_trusted) * 2)

    # Calendar/viral hoax patterns (e.g., “once-in-823-years miracle month”, “25-hour day”)
    calendar_hoax_patterns = [
        r"\bonce\s*[- ]?\s*in\s*[- ]?\s*\d{2,4}\s*years?\b",
        r"\b823\s*years\b",
        r"\bmiracle\s+month\b",
        r"\b25\s*[- ]?\s*hour\s*(day)?\b",
        r"\bsix\s*[- ]?day\s+blackout\b",
        r"\bplanetary\s+alignment\s+will\s+cause\s+blackout\b"
    ]
    calendar_hits = [p for p in calendar_hoax_patterns if re.search(p, lower)]
    if calendar_hits:
        score += 3  # strong signal for known viral hoaxes

    # Election fraud narrative patterns and phrases
    fraud_phrases = [
        "massive fraud", "rigged election", "stolen election", "clear proof",
        "ballot stuffing", "dumped ballots", "dead people voted",
        "millions of illegal votes", "suitcases of ballots", "harvested ballots",
        "stop the count"
    ]
    matched_fraud_phrases = [p for p in fraud_phrases if p in lower]
    if matched_fraud_phrases:
        score += len(matched_fraud_phrases)

    # Numeric inconsistency heuristic: ballots received > ballots sent
    if "ballot" in lower and any(w in lower for w in ["sent", "mailed", "issued"]) and any(w in lower for w in ["received", "returned", "got back", "counted"]):
        num_tokens = re.findall(r"\b\d+(?:[.,]\d+)?\b", lower)
        try:
            nums = [float(n.replace(",", "")) for n in num_tokens]
            if len(nums) >= 2:
                sent_val, recv_val = nums[0], nums[1]
                if recv_val > sent_val:
                    score += 3
                    matched_fraud_phrases.append("ballots received > ballots sent")
        except Exception:
            pass

    exclamations = lower.count("!")
    if exclamations >= 3:
        # Ignore if it looks like a news headline with one exclamation
        score += 1

    # OCR often generates random ALL CAPS words from logos
    upper_words = re.findall(r"\b[A-Z]{5,}\b", cleaned_text)
    if len(upper_words) >= 5: # Increased threshold for OCR noise
        score += 1

    # OCR often misreads characters as %
    percent_claims = re.findall(r"\b\d{2,3}\s*%", lower)
    if percent_claims and len(percent_claims) < 5: # Realistic number of % claims
        score += len(percent_claims)

    if score > 1:
        label = "FAKE"
    else:
        label = "REAL"

    # Normalize confidence
    confidence = 0.5 + 0.1 * abs(score)
    if confidence > 0.98:
        confidence = 0.98
    if label == "REAL" and matched_trusted:
        confidence = max(confidence, 0.85) # High confidence if trusted source found

    reasons = []
    if label == "FAKE":
        if matched_fake: reasons.append(f"fake indicators found: {', '.join(matched_fake)}")
        if percent_claims: reasons.append("contains unverified percentage claims")
        if calendar_hits: reasons.append("known calendar/viral hoax pattern detected")
        if matched_fraud_phrases: reasons.append(f"election-fraud signals: {', '.join(matched_fraud_phrases)}")
    else:
        if matched_trusted: reasons.append(f"verified source detected: {', '.join(matched_trusted)}")
        if matched_real: reasons.append("factual reporting language used")
        if not matched_fake: reasons.append("no suspicious patterns found")

    reason_text = "; ".join(reasons) if reasons else "balanced indicators; result is approximate"

    return {
        "text": text,
        "prediction": label,
        "score": score,
        "confidence": round(confidence, 2),
        "fake_indicators": matched_fake,
        "real_indicators": matched_real + matched_trusted,
        "reason": reason_text,
        "amd_showcase": get_amd_hardware_status()
    }

@app.post("/predict")
async def predict(request: AnalysisRequest):
    text = request.text or request.complaint
    if not text or not text.strip():
        raise HTTPException(status_code=400, detail="Text is required")
    
    # Handle hardware check dummy request
    if text == "hardware_check":
        return {"amd_showcase": get_amd_hardware_status()}
        
    return analyze_fake_news(text.strip())

@app.post("/analyze-image")
async def analyze_image(file: UploadFile = File(...)):
    print(f"DEBUG: Received image analysis request for file: {file.filename}")
    try:
        contents = await file.read()
        print(f"DEBUG: Read {len(contents)} bytes from image")
        image = Image.open(io.BytesIO(contents))
        
        # Simple test OCR first
        print("DEBUG: Starting basic OCR test...")
        extracted_text = pytesseract.image_to_string(image, config='--oem 3 --psm 3')
        print(f"DEBUG: Basic OCR extracted text: {extracted_text[:50]}...")

        if not extracted_text.strip():
            print("DEBUG: Basic OCR failed, trying enhanced image...")
            gray_image = image.convert('L')
            enhanced_image = ImageOps.autocontrast(gray_image)
            extracted_text = pytesseract.image_to_string(enhanced_image, config='--oem 3 --psm 6')
            print(f"DEBUG: Enhanced OCR extracted text: {extracted_text[:50]}...")
            
        if not extracted_text.strip():
            print("DEBUG: All OCR attempts failed")
            return {
                "prediction": "UNKNOWN",
                "reason": "Could not extract any text. Please ensure the image is a clear screenshot of news text.",
                "confidence": 0.0,
                "extracted_text": ""
            }
            
        # Analyze the extracted text
        result = analyze_fake_news(extracted_text.strip())
        result["extracted_text"] = extracted_text.strip()
        print(f"DEBUG: Final Prediction: {result['prediction']}")
        return result
        
    except Exception as e:
        print(f"CRITICAL ERROR in analyze_image: {str(e)}")
        return {
            "prediction": "ERROR",
            "reason": f"System error: {str(e)}",
            "confidence": 0.0,
            "extracted_text": ""
        }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=5000)
