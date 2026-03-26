package com.fake.news.backend_springboot.Controller;

import com.fake.news.backend_springboot.dto.ApiResponse;
import org.springframework.core.io.Resource;
import org.springframework.http.*;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.multipart.MultipartFile;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/ai")
public class AiController {

    private final RestTemplate restTemplate = new RestTemplate();

    @PostMapping("/analyze")
    public ResponseEntity<ApiResponse<Object>> analyze(@RequestBody Map<String, String> body) {
        String text = body.get("text");

        if (text == null || text.isBlank()) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(new ApiResponse<>(false, "text is required"));
        }

        Map<String, String> payload = new HashMap<>();
        payload.put("text", text);

        Object result = restTemplate.postForObject(
                "http://localhost:5000/predict",
                payload,
                Object.class
        );

        ApiResponse<Object> response = new ApiResponse<>(
                true,
                "Analysis successful",
                result
        );

        return ResponseEntity.ok(response);
    }

    @PostMapping("/analyze-image")
    public ResponseEntity<ApiResponse<Object>> analyzeImage(@RequestParam("file") MultipartFile file) {
        if (file.isEmpty()) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(new ApiResponse<>(false, "file is required"));
        }

        try {
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.MULTIPART_FORM_DATA);

            MultiValueMap<String, Object> body = new LinkedMultiValueMap<>();
            body.add("file", file.getResource());

            HttpEntity<MultiValueMap<String, Object>> requestEntity = new HttpEntity<>(body, headers);

            ResponseEntity<Object> response = restTemplate.exchange(
                    "http://localhost:5000/analyze-image",
                    HttpMethod.POST,
                    requestEntity,
                    Object.class
            );

            ApiResponse<Object> apiResponse = new ApiResponse<>(
                    true,
                    "Image analysis successful",
                    response.getBody()
            );

            return ResponseEntity.ok(apiResponse);

        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(false, "Image analysis failed: " + e.getMessage()));
        }
    }
}

