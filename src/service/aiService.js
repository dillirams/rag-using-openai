import OpenAI from "openai";
import dotenv from "dotenv";
import fs from "fs";

dotenv.config({ path: "../../.env" });

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});


const vector_store = await client.vectorStores.create({
  name: "Support FAQ",
});

console.log("Vector store:", vector_store.id);


const filePath = new URL("../data/company.txt", import.meta.url).pathname;


const file = await client.files.create({
  file: fs.createReadStream(filePath),
  purpose: "assistants"
});

console.log("File uploaded:", file.id);

// Add to vector store
await client.vectorStores.files.createAndPoll(
  vector_store.id,
  { file_id: file.id }
);

console.log("Vector store ready");