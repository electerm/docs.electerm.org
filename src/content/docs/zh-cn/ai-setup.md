---
title: "连接 AI 模型"
description: 在 Electerm 中配置 AI 服务商，从预设到自定义端点。
---

Electerm 兼容三种 LLM 接口格式：OpenAI Chat Completions、OpenAI Responses 和 Anthropic Messages。在 AI 设置中配置一次服务商，即可在 [AI 聊天面板](/zh-cn/ai/)、书签和主题编辑器以及智能体模式中使用。

> 发送给远程模型的文本会经过互联网传输，可能被服务商记录。除非使用本地或可信模型，否则不要在 AI 提示中输入真实密码、私钥或 API 密钥。

## 两分钟接入服务商

1. 打开 AI 设置，点击 **Presets** 下拉按钮。选择预设会自动填充名称、API URL、API 路径、模型和认证头。
2. 在凭据栏粘贴自己的 **API 密钥**。
3. 点击**测试连接**验证端点，然后**保存**。
4. 打开 AI 侧栏，就一小段不含敏感信息的终端输出提问。

| 预设 | API URL | 默认模型 |
| --- | --- | --- |
| AtlasCloud | `https://api.atlascloud.ai/v1` | `deepseek-ai/deepseek-v4-flash` |
| DeepSeek | `https://api.deepseek.com/v1` | `deepseek-chat` |
| OpenAI | `https://api.openai.com/v1` | `gpt-4o` |
| Anthropic Claude | `https://api.anthropic.com/v1`（路径 `/messages`） | `claude-sonnet-4-6` |
| OpenRouter | `https://openrouter.ai/api/v1` | `openai/gpt-4o-mini` |
| OrcaRouter | `https://api.orcarouter.ai/v1` | `orcarouter/free` |
| Google Gemini | `https://generativelanguage.googleapis.com/v1beta/openai` | `gemini-3.8-flash` |
| Groq | `https://api.groq.com/openai/v1` | `llama-3.3-70b-versatile` |
| Together AI | `https://api.together.xyz/v1` | `meta-llama/Llama-3.3-70B-Instruct-Turbo` |
| Mistral AI | `https://api.mistral.ai/v1` | `mistral-large-latest` |
| MiniMax（国际 / 国内） | `https://api.minimax.io/v1` / `https://api.minimax.cn/v1` | `MiniMax-M3.1-Flash` |
| xAI (Grok) | `https://api.x.ai/v1` | `grok-3-mini` |
| Perplexity | `https://api.perplexity.ai` | `sonar` |
| Moonshot (Kimi) | `https://api.moonshot.cn/v1` | `moonshot-v1-8k` |
| SiliconFlow | `https://api.siliconflow.cn/v1` | `deepseek-ai/DeepSeek-V4-Flash` |

预设中还有 x6.ai、胜算云、Infistar、PackyCode、ApiMart、ApiSmart、Sidrune 等中转服务。任何自定义 OpenAI 兼容端点同样可用，包括本地 Ollama 服务。

## 使用免费的 ai.electerm.org 服务

[ai.electerm.org](https://ai.electerm.org/) 是 Electerm 开发者为 Electerm 用户提供的免费 AI 服务。

1. 用 GitHub 账号登录 [ai.electerm.org](https://ai.electerm.org/)。
2. 在个人资料页复制 API 密钥。
3. 在 AI 设置中使用 API URL `https://ai.electerm.org/api/ai`、API 路径 `/chat/completions`，粘贴密钥并保存。

该服务运行在免费额度账号上，重度使用可能触发限制。遇到这种情况，可自行注册 Mistral、OpenRouter 等服务商的密钥，或参考[免费 LLM API 列表](https://github.com/cheahjs/free-llm-api-resources)。

## 字段说明

可以保存多个配置，在 AI 设置列表中切换当前生效的一个。

| 字段 | 作用 |
| --- | --- |
| 名称 | 可选标签，便于区分多个配置（"DeepSeek 中转"、"本地 Ollama"）。 |
| API URL | 服务商 API 的基础 URL。 |
| API 路径 | 路径及接口格式：`/chat/completions`（OpenAI Chat Completions，默认）、`/responses`（OpenAI Responses）或 `/messages`（Anthropic Messages）。表单中显示组合后的 **Full Url**。 |
| AI 模型 | 模型 ID，必须在所选端点上存在。点击刷新按钮可从 API URL 拉取模型列表。 |
| 上下文长度 | 模型上下文窗口；保持 auto 则按模型名自动识别。聊天面板会显示会话已占用的比例。 |
| API 密钥 | 服务商凭据，请妥善保管。 |
| 认证头 | 密钥发送方式：`Authorization: Bearer`（默认）、`x-api-key`、`api-key`、`Authorization: Api-Key` 或纯 `Authorization`。 |
| AI 角色 | 设定助手上下文的系统提示词，例如"终端专家，提供不同系统下命令，简要解释用法，用 markdown 格式"。 |
| 语言 | 回复语言，可从列表选择或自定义。 |
| 代理 | AI 请求的可选代理：`socks5://127.0.0.1:1080`、`http://127.0.0.1:8080`、`https://proxy.example.com:3128`。 |

**保存**仅保存配置；**保存并应用**会同时将其设为当前配置。

## 管理配置与缓存

- 每次保存的配置都会进入表单下方的**配置历史**（最多 20 条），点击即可重新加载。
- AI 建议会在本地缓存以减少 API 调用。缓存数量显示在表单底部，答案过时时点击**清除**。
- 如果聊天正常但智能体无法调用工具，核对接口格式和服务商的工具支持。同名模型在不同提供商上的表现可能不同。

## Wiki 参考

- [AI 服务商与模型设置](https://github.com/electerm/electerm/wiki/AI-model-config-guide)

## 博客文章

- [ai.electerm.org：electerm 里的免费 AI，不用自己买 key](https://electerm.org/blogs/ai-electerm-org/cn/)
- [同一个模型名，未必是同一套权重：便宜中转为什么跑不动 electerm 的 agent](https://electerm.org/blogs/same-model-different-weights/cn/)