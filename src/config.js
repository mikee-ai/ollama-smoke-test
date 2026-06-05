export const config = {
  OLLAMA_BASE_URL: process.env.OLLAMA_BASE_URL ?? "http://localhost:11434",
  MODEL_NAME: process.env.MODEL_NAME ?? "qwen2.5:7b-instruct",
};
