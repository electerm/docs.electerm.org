---
title: "Connect an AI model"
description: Configure an AI provider in Electerm, from presets to custom endpoints.
---

Electerm works with any LLM API that speaks one of three wire formats: OpenAI Chat Completions, OpenAI Responses, or Anthropic Messages. Configure a provider once in the AI settings, then use it from the [AI chat panel](/ai/), the bookmark and theme editors, and agent mode.

> Text you send to a remote model travels over the internet and may be logged by the provider. Never paste real passwords, private keys or API secrets into AI prompts unless you run a local or trusted model.

## Connect a provider in two minutes

1. Open the AI settings and click the **Presets** dropdown. Selecting a preset fills the name, API URL, API path, model and auth header fields.
2. Paste your own **API key** into the credential field.
3. Click **Test Connection** to verify the endpoint, then **Save**.
4. Open the AI side panel and ask a question about a short, non-sensitive piece of terminal output.

| Preset | API URL | Default model |
| --- | --- | --- |
| AtlasCloud | `https://api.atlascloud.ai/v1` | `deepseek-ai/deepseek-v4-flash` |
| DeepSeek | `https://api.deepseek.com/v1` | `deepseek-chat` |
| OpenAI | `https://api.openai.com/v1` | `gpt-4o` |
| Anthropic Claude | `https://api.anthropic.com/v1` (path `/messages`) | `claude-sonnet-4-6` |
| OpenRouter | `https://openrouter.ai/api/v1` | `openai/gpt-4o-mini` |
| OrcaRouter | `https://api.orcarouter.ai/v1` | `orcarouter/free` |
| Google Gemini | `https://generativelanguage.googleapis.com/v1beta/openai` | `gemini-3.8-flash` |
| Groq | `https://api.groq.com/openai/v1` | `llama-3.3-70b-versatile` |
| Together AI | `https://api.together.xyz/v1` | `meta-llama/Llama-3.3-70B-Instruct-Turbo` |
| Mistral AI | `https://api.mistral.ai/v1` | `mistral-large-latest` |
| MiniMax (Global / China) | `https://api.minimax.io/v1` / `https://api.minimax.cn/v1` | `MiniMax-M3.1-Flash` |
| xAI (Grok) | `https://api.x.ai/v1` | `grok-3-mini` |
| Perplexity | `https://api.perplexity.ai` | `sonar` |
| Moonshot (Kimi) | `https://api.moonshot.cn/v1` | `moonshot-v1-8k` |
| SiliconFlow | `https://api.siliconflow.cn/v1` | `deepseek-ai/DeepSeek-V4-Flash` |

The picker also includes relay presets such as x6.ai, Shengsuanyun, Infistar, PackyCode, ApiMart, ApiSmart and Sidrune. Any custom OpenAI-compatible endpoint works too, including a local Ollama server.

## Use the free ai.electerm.org service

[ai.electerm.org](https://ai.electerm.org/) is a free AI service run by the Electerm developer for Electerm users.

1. Sign in at [ai.electerm.org](https://ai.electerm.org/) with your GitHub account.
2. Copy the API key from your profile page.
3. In the AI settings, use API URL `https://ai.electerm.org/api/ai` with API path `/chat/completions`, paste the key and save.

The service runs on a free-tier account, so heavy use may hit limits. If that happens, register your own key with a provider such as Mistral or OpenRouter, or browse the [free LLM API list](https://github.com/cheahjs/free-llm-api-resources).

## Field reference

You can keep several configurations and switch the active one from the AI settings list.

| Field | What it does |
| --- | --- |
| Name | Optional label, useful with several configs ("DeepSeek relay", "Local Ollama"). |
| API URL | Base URL of the provider API. |
| API Path | Path and wire format: `/chat/completions` (OpenAI Chat Completions, default), `/responses` (OpenAI Responses) or `/messages` (Anthropic Messages). The form shows the combined **Full Url**. |
| AI model | Model ID, which must exist at the chosen endpoint. Use the refresh button to fetch the model list from the API URL. |
| Context length | Model context window; leave on auto to detect it from the model name. The chat panel shows how much of it the conversation uses. |
| API Key | Your provider credential. Keep it private. |
| Auth Header | How the key is sent: `Authorization: Bearer` (default), `x-api-key`, `api-key`, `Authorization: Api-Key` or plain `Authorization`. |
| AI role | System prompt that sets the assistant's context, e.g. "Terminal expert, provide commands for different OS, explain usage briefly, use markdown format". |
| Language | Language for responses; pick from the list or type a custom one. |
| Proxy | Optional proxy for AI requests: `socks5://127.0.0.1:1080`, `http://127.0.0.1:8080`, `https://proxy.example.com:3128`. |

**Save** keeps the configuration; **save and apply** also makes it the active one.

## Keep configs and cache tidy

- Every saved configuration lands in **Config History** below the form (up to 20 entries). Click an entry to reload it.
- AI suggestions are cached locally to save API calls. The cache count shows at the bottom of the form; click **Clear** when answers go stale.
- If chat works but agent tool use does not, check the API format and the provider's tool support. The same model name at different providers can behave differently.

## Wiki reference

- [AI providers and model settings](https://github.com/electerm/electerm/wiki/AI-model-config-guide)

## Blog walkthroughs

- [ai.electerm.org: Free AI in Electerm, No Key to Buy](https://electerm.org/blogs/ai-electerm-org/)
- [Same model name, different weights: when a cheap API relay breaks electerm's agent](https://electerm.org/blogs/same-model-different-weights/)