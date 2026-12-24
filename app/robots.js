import { VAULT_URL } from "@/lib/site";

const AI_BOTS = ["OAI-SearchBot", "ChatGPT-User", "GPTBot", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "DuckAssistBot", "MistralAI-User", "CCBot"];

export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/" }, { userAgent: AI_BOTS, allow: "/" }],
    sitemap: `${VAULT_URL}/sitemap.xml`,
    host: VAULT_URL,
  };
}