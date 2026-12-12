"use strict";

/* ==========================================================================
   Provider registry
   --------------------------------------------------------------------------
   Checked against each provider's own documentation on 11 Dec 2026.

   FREE (no credit card; work with a plain API key):
   - Groq:        OpenAI GPT-OSS 120B / 20B (the only Groq chat models still
                  offered on the free plan; Llama 3.1 8B / 3.3 70B are now
                  Enterprise-only). Free limits drop to 10 requests/minute and
                  100 requests/day per model from 14 Dec 2026.
   - OpenRouter:  "openrouter/free" router plus a few ":free" models. Free
                  models rotate often, so the router is the safest default.
                  Free limits: 20 requests/minute, ~50 requests/day (more once
                  you have bought credits).
   - Google:      Gemini Flash models on the AI Studio free tier. Google may
                  use free-tier prompts to improve its products, and the free
                  tier is not offered in every region.

   PAID (listed in paidModels so the UI can flag them):
   - Anthropic:   Claude Fable / Opus / Sonnet / Haiku (current generation).
   - OpenAI, DeepSeek, Mistral, Together: no free API access any more
                  (Mistral and Together require prepaid credits; DeepSeek and
                  OpenAI are pay-as-you-go). Kept so saved settings and existing
                  keys keep working.
   ========================================================================== */

const DEFAULT_MODEL = "openai/gpt-oss-120b";

const ANTHROPIC_MODELS = [
  "claude-fable-5-2",   // strongest: demanding reasoning, long-horizon agentic work
  "claude-opus-5-5",    // long-running agentic coding and knowledge work
  "claude-sonnet-5-5",  // best balance of speed and intelligence
  "claude-haiku-5-5"    // fastest, lowest cost
];

const OPENAI_MODELS = [
  "gpt-6-astra",   // flagship
  "gpt-6.1-sol",   // near-flagship at lower cost
  "gpt-6.1-terra", // fast and efficient
  "gpt-6-luna"     // cheapest, high-volume
];

const DEEPSEEK_MODELS = [
  "deepseek-flash",  // fast and very cheap (current name for V4 Flash)
  "deepseek-v4-pro"  // strongest DeepSeek
];

const MISTRAL_MODELS = [
  "mistral-small-latest",
  "mistral-medium-latest",
  "mistral-large-latest"
];

const TOGETHER_MODELS = [
  "deepseek-ai/DeepSeek-V4-Flash-0731",
  "zai-org/GLM-5.3-Flash",
  "zai-org/GLM-5.3",
  "moonshotai/Kimi-K3",
  "deepseek-ai/DeepSeek-V4-Pro-0813",
  "meta-llama/Llama-3.3-70B-Instruct-Turbo"
];

const PROVIDERS = Object.freeze([
  {
    id: "groq",
    label: "Groq",
    baseUrl: "https://api.groq.com/openai/v1",
    defaultModel: DEFAULT_MODEL,
    models: [
      "openai/gpt-oss-120b", // free, strongest
      "openai/gpt-oss-20b"   // free, fastest
    ]
  },

  {
    id: "openrouter",
    label: "OpenRouter",
    baseUrl: "https://openrouter.ai/api/v1",
    defaultModel: "openrouter/free",
    models: [
      "openrouter/free",                        // router: picks a working free model per request
      "nvidia/nemotron-3-ultra-550b-a55b:free", // 550B reasoning / agents, 1M context
      "google/gemma-4-31b-it:free",             // Gemma 4 31B
      "meta/muse-ember-1.1:free",               // fast Meta model for chat and coding
      "nvidia/nemotron-3.5-super-vl:free",      // 120B multimodal, 1M context
      "google/gemma-4-26b-a4b-it:free"          // Gemma 4 26B MoE
    ]
  },

  {
    id: "google",
    label: "Google Gemini",
    baseUrl: "https://generativelanguage.googleapis.com/v1beta/openai",
    defaultModel: "gemini-3.8-flash",
    models: [
      "gemini-3.8-flash",     // free tier, strongest Flash
      "gemini-3.5-flash-lite" // free tier, fastest
    ]
  },

  {
    id: "anthropic",
    label: "Anthropic",
    baseUrl: "https://api.anthropic.com/v1",
    defaultModel: "claude-sonnet-5-5",
    models: ANTHROPIC_MODELS,
    paidModels: new Set(ANTHROPIC_MODELS)
  },

  {
    id: "openai",
    label: "OpenAI",
    baseUrl: "https://api.openai.com/v1",
    defaultModel: "gpt-6-luna",
    models: OPENAI_MODELS,
    paidModels: new Set(OPENAI_MODELS)
  },

  {
    id: "deepseek",
    label: "DeepSeek",
    baseUrl: "https://api.deepseek.com",
    defaultModel: "deepseek-flash",
    models: DEEPSEEK_MODELS,
    paidModels: new Set(DEEPSEEK_MODELS)
  },

  {
    id: "mistral",
    label: "Mistral",
    baseUrl: "https://api.mistral.ai/v1",
    defaultModel: "mistral-small-latest",
    models: MISTRAL_MODELS,
    paidModels: new Set(MISTRAL_MODELS)
  },

  {
    id: "together",
    label: "Together",
    baseUrl: "https://api.together.xyz/v1",
    defaultModel: "deepseek-ai/DeepSeek-V4-Flash-0731",
    models: TOGETHER_MODELS,
    paidModels: new Set(TOGETHER_MODELS)
  }
].map(p => Object.freeze({ ...p, requiresKey: true })));

const LEGACY_ALIASES = Object.freeze({
  "openai-compatible": "openai",
  "OpenAI-compatible": "openai",
  "Groq": "groq",
  "gemini": "google",
  "ollama": "groq",
  "lmstudio": "groq"
});

function getProvider(id) {
  const resolved = LEGACY_ALIASES[id] || id;
  return PROVIDERS.find(p => p.id === resolved) || PROVIDERS[0];
}

function providerBaseUrl(id) {
  return getProvider(id).baseUrl;
}

function providerModels(id) {
  return getProvider(id).models;
}

// Returns `model` if this provider offers it, otherwise the provider's default. Use it when
// loading saved settings so a retired model ID (for example "llama-3.1-8b-instant" on Groq)
// falls back to a working one instead of failing on every request.
function resolveModel(id, model) {
  const provider = getProvider(id);
  const wanted = typeof model === "string" ? model.trim() : "";
  return wanted && provider.models.includes(wanted) ? wanted : provider.defaultModel;
}

function isPaidModel(id, model) {
  const provider = getProvider(id);
  return Boolean(provider.paidModels && provider.paidModels.has(model));
}

/* --------------------------------------------------------------------------
   Base URL validation (security)
   ------------------------------------------------------------------------ */

function isBlockedHost(hostname) {
  const host = hostname.toLowerCase().replace(/\.$/, "");

  if (host.includes(":") || host.startsWith("[")) return true;
  if (host === "localhost" || host.endsWith(".localhost")) return true;
  if (host.endsWith(".local") || host.endsWith(".internal") || host.endsWith(".lan") || host.endsWith(".home.arpa")) return true;
  if (!host.includes(".")) return true;

  const m = host.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (m) {
    const [a, b] = [Number(m[1]), Number(m[2])];
    return (
      a === 0 || a === 10 || a === 127 ||
      (a === 100 && b >= 64 && b <= 127) ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      a >= 224
    );
  }
  return false;
}

function normalizeBaseUrl(input) {
  if (typeof input !== "string" || !input.trim()) {
    throw new Error("Enter a base URL for this provider.");
  }
  let url;
  try {
    url = new URL(input.trim());
  } catch {
    throw new Error("The base URL is not a valid web address.");
  }
  if (url.protocol !== "https:") {
    throw new Error("The base URL must start with https://.");
  }
  if (url.username || url.password) {
    throw new Error("The base URL must not contain a username or password.");
  }
  if (url.search || url.hash) {
    throw new Error("The base URL must not contain a query string or fragment.");
  }
  if (isBlockedHost(url.hostname)) {
    throw new Error("Local and private network addresses are not allowed. Use a public provider URL.");
  }
  return url.href.replace(/\/+$/, "");
}

function resolveBaseUrl(id, userBaseUrl) {
  const provider = getProvider(id);
  const candidate = (typeof userBaseUrl === "string" && userBaseUrl.trim()) || provider.baseUrl;
  return normalizeBaseUrl(candidate);
}

function chatEndpoint(id, userBaseUrl) {
  return `${resolveBaseUrl(id, userBaseUrl)}/chat/completions`;
}

function modelsEndpoint(id, userBaseUrl) {
  return `${resolveBaseUrl(id, userBaseUrl)}/models`;
}

/* --------------------------------------------------------------------------
   Key helpers (security)
   ------------------------------------------------------------------------ */

function maskKey(key) {
  if (typeof key !== "string" || !key) return "";
  return key.length <= 8 ? "••••" : `••••••••${key.slice(-4)}`;
}

function cleanApiKey(key) {
  const value = typeof key === "string" ? key.trim() : "";
  if (!value) return "";
  if (value.length > 512 || /\s/.test(value) || /[^\x21-\x7E]/.test(value)) {
    throw new Error("That does not look like a valid API key.");
  }
  return value;
}

function redactSecrets(text, keys) {
  let out = String(text ?? "");
  for (const key of keys || []) {
    if (typeof key === "string" && key.length >= 8) out = out.split(key).join("[redacted]");
  }
  return out;
}

function listProviders() {
  return PROVIDERS.map(({ id, label, baseUrl, defaultModel, models, paidModels, requiresKey }) => ({
    id, label, baseUrl, defaultModel, models, paidModels: paidModels ? [...paidModels] : [], requiresKey
  }));
}

module.exports = {
  PROVIDERS,
  DEFAULT_MODEL,
  getProvider,
  providerBaseUrl,
  providerModels,
  resolveModel,
  isPaidModel,
  normalizeBaseUrl,
  resolveBaseUrl,
  chatEndpoint,
  modelsEndpoint,
  maskKey,
  cleanApiKey,
  redactSecrets,
  listProviders
};
module.exports.default = module.exports;