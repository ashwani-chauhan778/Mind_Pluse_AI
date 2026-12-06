# MindPulse AI

**Multi-Modal Emotion Recognition and Mental Health Monitoring System**

B.Tech Project · Computer Science and Engineering (AI & ML) · Department of Computer Engineering & Applications, GLA University, Mathura

> MindPulse AI is a **decision-support tool**. It highlights emotional patterns and raises alerts for human review. It does not diagnose any condition and does not replace the judgement of a qualified professional.

---

## Overview

In teletherapy, online classes and remote customer support, much of the non-verbal information a professional would normally rely on (facial expressions, tone, tempo of voice) is compressed, delayed or lost. MindPulse AI gives professionals an objective, continuous view of a person's emotional state by combining two independent signals:

- **Visual pipeline** – analyses facial expressions
- **Audio pipeline** – analyses vocal characteristics

Their predictions are fused into one more dependable estimate across five states: **happiness, sadness, anxiety, frustration, neutrality**.

## Key Features

- Real-time facial emotion recognition (OpenCV + MediaPipe + CNN)
- Real-time speech emotion recognition (PyAudio + Librosa + LSTM)
- Confidence-aware, per-emotion multi-modal fusion with automatic single-modality fallback
- Temporal smoothing and session / daily / weekly mood trends
- Risk and alert monitoring for sustained negative states
- Live professional dashboard with confidence and data-quality indicators
- Consent-first design: explicit, revocable consent per modality
- Privacy by design: raw video/audio processed in memory, only structured, encrypted emotion records stored
- Role-based access (Administrator, Professional, Client) and full audit logging
- Deployable on an edge device (low latency, privacy) or on the cloud (scale)

## System Architecture

A Session Orchestrator coordinates the following agents:

| Agent | Responsibility |
| --- | --- |
| Facial Emotion Recognizer | Face detection, alignment, CNN-based expression classification |
| Speech Emotion Recognizer | Audio capture, MFCC / chroma / Mel features, LSTM classification |
| Multi-Modal Fusion Engine | Late fusion using per-emotion weights scaled by modality quality |
| Mood Trend Analyzer | Smoothing, session/daily/weekly summaries, volatility |
| Risk and Alert Monitor | Configurable rules on persistent negative states |
| Consent and Privacy Manager | Consent validation, retention enforcement, encryption, audit logs |

![System Architecture](docs/images/system-architecture.png)

## Repository Structure

```
Mind_Pluse_AI/
├── backend/        # Backend and AI services
├── frontend/       # Web interface
├── docs/           # Project documentation (synopsis, report, presentation, diagrams)
├── .gitignore
└── README.md
```

## Documentation

| Document | Location |
| --- | --- |
| Project Synopsis | `docs/synopsis/` |
| Phase 3 (100%) Progress Report | `docs/report/` |
| Presentation (PPT) | `docs/presentation/` |
| Diagrams (architecture, DFD, UML, ER) | `docs/diagrams/` |
| Screenshots | `docs/images/` |

## Tech Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React.js, Tailwind CSS, Recharts / Chart.js |
| Backend | Python, FastAPI, JWT, WebSocket |
| Computer Vision | OpenCV, MediaPipe |
| Audio | PyAudio, Librosa |
| AI/ML | TensorFlow / PyTorch, scikit-learn, NumPy |
| Database | MongoDB |
| DevOps | Docker, NGINX, GitHub Actions |

## Datasets

Models are trained on public datasets mapped to the five target classes:

- **FER-2013** – facial expressions
- **RAVDESS** – emotional speech

## Getting Started

Setup and run instructions are maintained alongside the code in `backend/` and `frontend/`.

<!-- TODO: add the exact install/run commands after confirming with the code maintainers. -->

## Ethical Use and Privacy

- Outputs are probabilistic estimates shown with confidence, never medical diagnoses
- Consent is required before any capture and can be withdrawn at any time
- Raw media is not stored by default
- Retention periods are enforced and every access to emotional data is logged
- Aligned with the principles of India's Digital Personal Data Protection Act, 2023

## Team

| Name | GitHub |
| --- | --- |
| Ashwani Chauhan | [@your-github-username](https://github.com/your-github-username) |
| Ayush Goswami | [@ayushgoswami666](https://github.com/ayushgoswami666) |
| Ashish Agarwal | [@ashish-github-username](https://github.com/ashish-github-username) |

**Project Guide:** [Guide Name, Designation]

## Acknowledgements

Thanks to our guide, the Department of Computer Engineering & Applications, GLA University, and the volunteers who took part in our test sessions.

## References

Key sources include Ekman (1992), Picard (1997), the FER-2013 and RAVDESS datasets, and the MediaPipe and Librosa papers. The full list is in the project report under `docs/report/`.
