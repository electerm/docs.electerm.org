---
title: "配置 AI 并在终端中使用"
---

## 连接模型

1. 打开 AI 设置，选择服务商预设，或填写 API 基础 URL、路径和模型 ID。接口格式按服务端选择：OpenAI Chat Completions、OpenAI Responses 或 Anthropic Messages。
2. 在凭据栏填入服务商密钥并测试连接。使用 Electerm 托管 AI 时，登录 [Electerm AI](https://ai.electerm.org/)，从个人资料取得密钥，并按服务提供的地址配置。
3. 打开 AI 侧栏，在终端中选择一小段不含敏感信息的错误输出，请它解释，再对照产生该输出的主机和命令核实。使用远程模型时，提交的文本会发送给服务商。

## 按任务选择功能

- **命令建议和脚本**会生成候选文本，可先审阅再使用。说明使用的 shell 和希望得到的结果。
- **生成书签或主题**：在相应编辑器的 AI 标签描述主机或配色，检查生成的字段后保存。实际凭据在书签的身份验证表单填写。
- **智能体模式**可以操作终端。批准前确认当前会话和建议执行的操作。如果聊天正常但无法调用工具，核对接口格式和服务商的工具支持。同名模型在不同提供商上的工具调用表现可能不同。
- 使用外部助手访问 Electerm 时，可以配置 [MCP 小组件](/zh-cn/extensions/)，选择对它开放的功能。

## Wiki 参考

- [AI 服务商与模型设置](https://github.com/electerm/electerm/wiki/AI-model-config-guide)
- [用 AI 生成书签](https://github.com/electerm/electerm/wiki/Create-bookmark-by-AI)
- [在外部 AI 对话中生成书签的格式](https://github.com/electerm/electerm/wiki/system-prompt-you-can-use-in-any-LLM-chat-to-create-electerm-bookmark-data)

## 博客文章

- [Electerm AI 功能 — 命令辅助、智能书签、主题与 Agent 模式](https://electerm.org/blogs/ai-features-guide/cn/)
- [ai.electerm.org：electerm 里的免费 AI，不用自己买 key](https://electerm.org/blogs/ai-electerm-org/cn/)
- [同一个模型名，未必是同一套权重：便宜中转为什么跑不动 electerm 的 agent](https://electerm.org/blogs/same-model-different-weights/cn/)
