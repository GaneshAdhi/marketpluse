// ingest.mjs (Corrected with Batching)

import { Kafka } from "kafkajs";
import fs from "fs";
import csv from "csv-parser";

// --- Configuration ---
const REDPANDA_BROKER = "localhost:9092";
const TOPIC_NAME = "trade-data";
const CSV_FILE_PATH = "./trades_data.csv";
const BATCH_SIZE = 500; // Send messages in chunks of 500

// --- Kafka Producer Setup ---
const kafka = new Kafka({
  clientId: "csv-ingestion-app",
  brokers: [REDPANDA_BROKER],
});

const producer = kafka.producer({
  // Allow for larger batches if needed, but client-side batching is better.
  allowAutoTopicCreation: true,
});

const run = async () => {
  await producer.connect();
  console.log("Connected to Redpanda broker.");

  let messageBatch = [];
  let totalMessagesSent = 0;

  // --- CSV Parsing and Batching Logic ---
  const stream = fs.createReadStream(CSV_FILE_PATH).pipe(csv());

  for await (const row of stream) {
    const message = {
      key: row.token_address,
      value: JSON.stringify(row),
    };
    messageBatch.push(message);

    // When the batch reaches the desired size, send it.
    if (messageBatch.length >= BATCH_SIZE) {
      try {
        await producer.send({
          topic: TOPIC_NAME,
          messages: messageBatch,
        });
        console.log(`Sent a batch of ${messageBatch.length} messages.`);
        totalMessagesSent += messageBatch.length;
        messageBatch = []; // Clear the batch
      } catch (error) {
        console.error("Error sending batch:", error);
        // Optional: decide if you want to stop or continue on error
      }
    }
  }

  // --- Send any remaining messages ---
  if (messageBatch.length > 0) {
    try {
      await producer.send({
        topic: TOPIC_NAME,
        messages: messageBatch,
      });
      console.log(`Sent the final batch of ${messageBatch.length} messages.`);
      totalMessagesSent += messageBatch.length;
    } catch (error) {
      console.error("Error sending final batch:", error);
    }
  }

  console.log(
    `\nCSV file successfully processed. Total messages sent: ${totalMessagesSent}`
  );

  await producer.disconnect();
  console.log("Disconnected from Redpanda broker.");
};

run().catch(console.error);
