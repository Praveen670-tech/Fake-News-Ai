import React from 'react';
import './Learn.css';

function Learn() {
    return (
        <div className="learn-container">
            <div className="learn-hero">
                <div>
                    <h1>About Fake News AI</h1>
                    <p>A concise overview of the project and the technologies used.</p>
                </div>
                <div className="amd-badge">
                    <img src="/img/amd-logo.png" alt="AMD" />
                    <div className="hackathon">AMD Slingshot Hackathon Showcase</div>
                </div>
            </div>

            <section>
                <h2>Project Overview</h2>
                <p>This project detects likely fake news using NLP and machine learning. It integrates a React frontend, Spring Boot backend, and a Python ML model.</p>
            </section>

            <section>
                <h2>Technologies Used</h2>
                <ul>
                    <li>React (Frontend)</li>
                    <li>Spring Boot (Backend APIs)</li>
                    <li>Python Machine Learning Model (training & inference)</li>
                </ul>
            </section>

            <section>
                <h2>How Fake News Detection Works</h2>
                <p>We analyze features such as writing tone, source reliability, lexical features using TF-IDF or word embeddings, and apply classifiers like Logistic Regression or Passive Aggressive Classifier to predict labels.</p>
            </section>

            <section>
                <h2>NLP Techniques & ML Algorithms</h2>
                <p>Common techniques include tokenization, stop-word removal, TF-IDF vectorization, sometimes word embeddings. Models used during experimentation include Logistic Regression, Passive Aggressive Classifier, and other linear models for speed and interpretability.</p>
            </section>

            <section>
                <h2>Model Training Workflow</h2>
                <ol>
                    <li>Collect labeled dataset of news articles.</li>
                    <li>Clean and preprocess text.</li>
                    <li>Vectorize with TF-IDF (or embeddings).</li>
                    <li>Train classifiers and validate with cross-validation.</li>
                    <li>Export model for inference in the backend or a microservice.</li>
                </ol>
            </section>

            <section>
                <h2>Data Processing Pipeline</h2>
                <p>Preprocessing -> Vectorization -> Model Inference -> Post-processing & explainability outputs.</p>
            </section>
        </div>
    );
}

export default Learn;
