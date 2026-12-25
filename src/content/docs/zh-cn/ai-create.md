---
title: "用 AI 创建书签、主题和快速命令"
description: 用自然语言描述需求，检查生成结果后保存。
---

书签、主题和快速命令编辑器各有 AI 标签。描述主机、配色或步骤，让模型生成字段，检查后保存。[智能体模式](/zh-cn/ai-agent/)在执行任务时也可以按请求创建这些内容。

> 描述会发送给所配置的 AI 服务商。除非使用本地或可信模型，否则不要在描述中包含真实密码、私钥、口令短语或 API 密钥。真实凭据请事后在书签的身份验证表单中填写。

## 用描述创建书签

1. 在新建书签界面点击 **create bookmark by AI**（通过 AI 创建书签）。
2. 用自然语言描述主机，例如：

   ```text
   SSH 连接到 192.168.0.10，用户名 admin，
   将远程 5900 端口转发到本地 5900，起始目录 /home/admin，
   使用 ssh-agent，添加隧道 127.0.0.1:8080 → 10.0.0.5:80。
   ```

3. 点击**生成**。弹窗显示格式化后的书签 JSON：可直接编辑、**复制**或**下载**为文件。
4. 点击**确认**创建书签。如果模型返回数组，会批量创建多个书签。

更想用 ChatGPT、Claude 等外部对话？使用[通用系统提示词](https://github.com/electerm/electerm/wiki/system-prompt-you-can-use-in-any-LLM-chat-to-create-electerm-bookmark-data)得到相同的 JSON 格式，或直接用在线[书签生成器](https://ai.electerm.org/bookmark-generator/)，无需安装。

已有书签可以用[智能体模式](/zh-cn/ai-agent/)批量修改某个字段。批准修改前，请核对选中的书签。

## 生成主题

打开**设置 → UI主题**，编辑或新建主题，使用**颜色选择器**和**文本编辑器**旁的 **AI** 标签。描述风格——"solarized 深色配琥珀色点缀、高对比度光标"——生成的配色会进入文本编辑器供检查。

主题是纯文本 `key=value` 行：UI 颜色如 `main`、`primary`、`error`，终端颜色带 `terminal:` 前缀（前景、背景、光标、选区和 16 个 ANSI 颜色）。用颜色选择器微调后**保存并应用**。**导出**会下载 `.txt` 文件；导入按钮读取同一格式，便于分享主题。内置目录包含 iTerm2 配色方案，[theme.electerm.org](https://theme.electerm.org/) 还提供浏览器内的实时预览和 AI 创建。

## 生成快速命令

在快速命令表单中打开 **create with AI** 标签，描述日常操作——"先看磁盘占用，再看内存占用前五的进程"。模型返回名称和有序步骤，写回表单供检查。

步骤可以输入**命令**（可设延迟和是否回车）、发送**按键**、**等待文本**（带超时）、或运行时**询问输入**。命令文本支持 `{{clipboard}}`、`{{time}}`、`{{date}}` 模板。添加标签分组，为常用命令绑定快捷键。AI 创建的快速命令只保存、绝不自动运行——运行和录制见[保存快速命令](/zh-cn/quick-commands/)。

## Wiki 参考

- [用 AI 生成书签](https://github.com/electerm/electerm/wiki/Create-bookmark-by-AI)
- [在外部 AI 对话中生成书签的格式](https://github.com/electerm/electerm/wiki/system-prompt-you-can-use-in-any-LLM-chat-to-create-electerm-bookmark-data)
- [快速命令步骤、录制与分组](https://github.com/electerm/electerm/wiki/quick-commands)
- [快速命令模板](https://github.com/electerm/electerm/wiki/quick-command-templates)

## 博客文章

- [Electerm AI 功能 — 命令辅助、智能书签、主题与 Agent 模式](https://electerm.org/blogs/ai-features-guide/cn/)
- [Electerm 主题编辑器：设计主题，实时重绘](https://electerm.org/blogs/theme-editor/cn/)
- [快速命令：一个按钮，四个步骤](https://electerm.org/blogs/quick-command-steps/cn/)
