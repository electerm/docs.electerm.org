---
title: "AI 聊天与智能体"
description: 提问、生成命令，让智能体在你的终端中执行任务。
---

打开会话旁的 AI 面板。要提问或聊天，选择 **Ask**。要让智能体执行任务，选择 **Agent**。[连接 AI 模型](/zh-cn/ai-setup/)后，两种模式以及书签、主题和快速命令编辑器都能使用同一个模型。

> 发送给远程模型的内容会经过互联网传输，可能被服务商记录。除非使用本地或可信模型，否则不要在 AI 提示中输入真实密码、私钥或 API 密钥。

## Ask 模式：终端旁的聊天

打开 AI 面板，保持 **Ask** 模式：

- **生成命令和脚本。** 描述目标和所用 shell，回答以 markdown 呈现。每个代码块都有**复制**和**在终端运行**按钮——运行会发送到你在面板终端选择器中勾选的标签页。
- **解释输出。** 在终端中选择文本，右键选择 **explain with AI**，或把输出粘贴进聊天。
- **修复报错。** 粘贴失败的命令和 stderr，得到修正版本。
- **附加上下文。** 可直接将截图粘贴到聊天输入框，发送前请检查是否包含敏感信息。也可以用回形针按钮或拖放添加文件。每条消息可附加最多 5 MB 的图片（PNG、JPEG、WebP 或 GIF）和 100 KB 的文本文件。每个文本文件只读取前 50 KB。

聊天以会话形式保存，可重新加载、重命名或删除。上下文指示器显示会话占模型窗口的比例；开启 **Auto compress**（或点击 **compress**）可在窗口将满时摘要旧对话。停止按钮可取消正在生成的回答。

终端的命令建议下拉中还有 **get AI suggestions** 按钮。为减少重复请求，Electerm 会在本地缓存最多 100 条建议记录。

## Agent 模式：会动手的 AI

切换到 **Agent** 可执行终端命令、传输文件、批量编辑书签或管理后台任务。开始前先选择审批模式。自动审批模式下，删除书签仍需确认。若要切换到其他应用，可在**设置 → AI → Agent** 中开启完成通知。示例、审批规则和工具列表见[用智能体模式执行任务](/zh-cn/ai-agent/)。

## 用 AI 创建

书签、主题和快速命令编辑器各有 AI 标签：用自然语言描述主机、配色或步骤，检查生成的字段后保存。智能体模式也可以按请求创建这些内容。见[用 AI 创建书签、主题和快速命令](/zh-cn/ai-create/)。

## 按任务选择功能

| 我想… | 从这里开始 |
| --- | --- |
| 使用自己的服务商或免费的 Electerm AI 服务 | [连接 AI 模型](/zh-cn/ai-setup/) |
| 让 AI 安全地执行多步任务 | [用智能体模式执行任务](/zh-cn/ai-agent/) |
| 用一段文字生成书签、主题或快速命令 | [用 AI 创建](/zh-cn/ai-create/) |
| 接入 Claude、Cursor 等外部助手 | [MCP 小组件](/zh-cn/extensions/) |

## Wiki 参考

- [AI 服务商与模型设置](https://github.com/electerm/electerm/wiki/AI-model-config-guide)
- [用 AI 生成书签](https://github.com/electerm/electerm/wiki/Create-bookmark-by-AI)
- [在外部 AI 对话中生成书签的格式](https://github.com/electerm/electerm/wiki/system-prompt-you-can-use-in-any-LLM-chat-to-create-electerm-bookmark-data)
- [MCP 小组件使用指南](https://github.com/electerm/electerm/wiki/MCP-Widget-Usage-Guide)

## 博客文章

- [Electerm AI 功能 — 命令辅助、智能书签、主题与 Agent 模式](https://electerm.org/blogs/ai-features-guide/cn/)
- [ai.electerm.org：electerm 里的免费 AI，不用自己买 key](https://electerm.org/blogs/ai-electerm-org/cn/)
- [同一个模型名，未必是同一套权重：便宜中转为什么跑不动 electerm 的 agent](https://electerm.org/blogs/same-model-different-weights/cn/)
