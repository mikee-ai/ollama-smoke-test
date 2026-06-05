import { chat } from "../src/llm.js";
import { config } from "../src/config.js";

const prompt = "Reply with exactly one short sentence confirming you are reachable.";

console.log(`→ Ollama: ${config.OLLAMA_BASE_URL}  model: ${config.MODEL_NAME}`);

const t0 = Date.now();
const out = await chat(prompt, { system: "You are a terse smoke-test responder." });
const dt = Date.now() - t0;

console.log(`✓ ${dt}ms — ${out.trim()}`);
