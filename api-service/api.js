// api.js

import express from "express";
import { WebSocketServer } from "ws";
import { Kafka } from "kafkajs";
import http from "http";

// --- Configuration ---
const REDPANDA_BROKER = "localhost:9092";
const TOPIC_NAME = "rsi-data";
const API_PORT = 3001;
const WS_PORT = 8081;

// --- In-Memory Cache ---
// This will store the latest RSI value for each token.
const latestRsiValues = new Map();

// --- Express API Setup ---
const app = express();
const server = http.createServer(app);

app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*"); // Allow CORS for development
  next();
});

// REST endpoint to get all latest RSI values
app.get("/api/rsi", (req, res) => {
  res.json(Object.fromEntries(latestRsiValues));
});

// --- WebSocket Server Setup ---
const wss = new WebSocketServer({ port: WS_PORT });

wss.on("connection", (ws) => {
  console.log("Client connected to WebSocket");
  ws.on("close", () => console.log("Client disconnected"));
});

function broadcast(data) {
  wss.clients.forEach((client) => {
    if (client.readyState === 1) {
      // WebSocket.OPEN
      client.send(JSON.stringify(data));
    }
  });
}

// --- Kafka Consumer Setup ---
const kafka = new Kafka({
  clientId: "api-service-consumer",
  brokers: [REDPANDA_BROKER],
});

const consumer = kafka.consumer({ groupId: "api-service-group" });

const run = async () => {
  await consumer.connect();
  await consumer.subscribe({ topic: TOPIC_NAME, fromBeginning: true });
  console.log(`Subscribed to topic "${TOPIC_NAME}"`);

  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      const rsiData = JSON.parse(message.value.toString());
      console.log("Received RSI update:", rsiData);

      // Update cache
      latestRsiValues.set(rsiData.token_address, rsiData);

      // Broadcast to all WebSocket clients
      broadcast(rsiData);
    },
  });

  // Start the server after Kafka is ready
  server.listen(API_PORT, () => {
    console.log(`🚀 API server listening on http://localhost:${API_PORT}`);
    console.log(`🚀 WebSocket server listening on ws://localhost:${WS_PORT}`);
  });
};

run().catch((e) => console.error("[api-service] Error:", e));
