---
title: "AI 聊天与智能体"
description: 提问、生成命令，让智能体在你的终端中执行任务。
---

Electerm 的 AI 位于会话旁的侧栏面板，有两种模式：**Ask（提问）**用于聊天，**Agent（智能体）**用于由 AI 亲自执行的任务。先配置一次模型（[连接 AI 模型](/zh-cn/ai-setup/)），即可在聊天面板、书签/主题/快速命令编辑器和智能体模式中使用。

> 发送给远程模型的文本会经过互联网传输，可能被服务商记录。除非使用本地或可信模型，否则不要在 AI 提示中输入真实密码、私钥或 API 密钥。

## Ask 模式：终端旁的聊天

打开 AI 面板，保持 **Ask** 模式：

- **生成命令和脚本。** 描述目标和所用 shell，回答以 markdown 呈现。每个代码块都有**复制**和**在终端运行**按钮——运行会发送到你在面板终端选择器中勾选的标签页。
- **解释输出。** 在终端中选择文本，右键选择 **explain with AI**，或把输出粘贴进聊天。
- **修复报错。** 粘贴失败的命令和 stderr，得到修正版本。
- **附加上下文。** 使用回形针按钮或拖放：图片（png/jpg/webp/gif，每条消息最多 5 MB）和文本文件（每条消息最多 100 KB）。

聊天以会话形式保存，可重新加载、重命名或删除。上下文指示器显示会话占模型窗口的比例；开启 **Auto compress**（或点击 **compress**）可在窗口将满时摘要旧对话。停止按钮可取消正在生成的回答。

终端的命令建议下拉中还有 **get AI suggestions** 按钮；建议会在本地缓存以减少 API 调用。

## Agent 模式：会动手的 AI

把面板切换到 **Agent**，描述一个任务。智能体规划步骤、在终端执行命令、读取输出并继续，行动前会请求你的批准。它还能修改设置、创建主题/快速命令/书签、通过 SFTP 传输文件、管理后台任务。批准控制和完整工具列表见[用智能体模式执行任务](/zh-cn/ai-agent/)。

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