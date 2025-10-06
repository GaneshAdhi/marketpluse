# 🚀 Real-Time Trading Analytics System

A **full-stack real-time trading analytics system** built as part of the **YEBELO Fullstack Developer Technical Assignment**.  
The project demonstrates end-to-end streaming data pipelines, backend processing with **Rust**, and a modern **Next.js dashboard** for visualization.  

---

## ✨ Features

- 📦 **Containerized Infrastructure** using Docker + Redpanda.  
- 📊 **Real-Time Data Streaming** from CSV → Redpanda.  
- 🦀 **Backend in Rust** to compute 14-period RSI (Relative Strength Index).  
- ⚛️ **Frontend Dashboard in Next.js** with live charts and token selector.  
- 📈 Visual RSI indicators with overbought/oversold levels.  
- 🔗 Demonstrates **event-driven architecture** with streaming pipelines.  

---

## 🛠️ Tech Stack

| Component         | Technology              |
|-------------------|-------------------------|
| Containerization  | Docker, Docker Compose  |
| Streaming Broker  | Redpanda (Kafka API)    |
| Backend           | Rust + Tokio + rdkafka  |
| Frontend          | Next.js (TypeScript)    |
| Charts            | Recharts                |

---

## 📐 System Architecture

```mermaid
flowchart LR
    CSV[CSV Trades Data] -->|Producer| RP[Redpanda - trade-data]
    RP -->|Consumer| RUST[Rust Service - RSI Calculator]
    RUST -->|Producer| RSI[Redpanda - rsi-data]
    RSI -->|WebSocket/API| DASH[Next.js Dashboard]
