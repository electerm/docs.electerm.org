---
title: "AI chat and agent"
description: Ask questions, generate commands, and let the agent run tasks in your terminals.
---

Open the AI panel beside your session. Choose **Ask** for chat or **Agent** to carry out a task. [Connect a model](/ai-setup/) once to use it in both modes and in the bookmark, theme and quick-command editors.

> Content you send to a remote model travels over the internet and may be logged by the provider. Never paste real passwords, private keys or API secrets into AI prompts unless you run a local or trusted model.

## Ask mode: chat beside the terminal

Open the AI panel and stay in **Ask** mode to:

- **Generate commands and scripts.** Describe the goal and your shell; the answer arrives as markdown. Every code block has **Copy** and **Run in terminal** buttons — run sends it to the tabs you pick in the panel's terminal selector.
- **Explain output.** Select text in a terminal, right-click and choose **explain with AI**, or paste output into the chat.
- **Fix errors.** Paste the failing command and its stderr for a corrected version.
- **Attach context.** Paste a screenshot directly into the chat box and check it for sensitive details before sending. You can also use the paperclip or drag in files. Each message accepts up to 5 MB of images (PNG, JPEG, WebP or GIF) and 100 KB of text files. Electerm reads the first 50 KB of each text file.

Chats are kept as sessions you can reload, rename or delete. A context indicator shows how much of the model's window the conversation uses; turn on **Auto compress** (or press **compress**) to summarize old turns before the window fills up. The stop button cancels a running answer.

The command-suggestions dropdown in a terminal also has a **get AI suggestions** button. Electerm caches up to 100 entries locally to reduce repeat requests.

## Agent mode: AI that acts

Switch to **Agent** to run terminal commands, transfer files, edit several bookmarks or manage background tasks. Choose the approval mode before starting. Bookmark deletion still requires confirmation in auto mode. Turn on completion notifications in **Settings → AI → Agent** if you plan to switch applications. See [Run tasks with agent mode](/ai-agent/) for examples, approval rules and tools.

## Create with AI

The bookmark, theme and quick-command editors each have an AI tab: describe the host, the colors or the steps in plain language, review the generated fields, then save. Agent mode can create the same items on request. See [Create bookmarks, themes and quick commands with AI](/ai-create/).

## Choose the tool for the task

| I want to… | Start here |
| --- | --- |
| Use my own provider or the free Electerm AI service | [Connect an AI model](/ai-setup/) |
| Let the AI run a multi-step task safely | [Run tasks with agent mode](/ai-agent/) |
| Draft a bookmark, theme or quick command from text | [Create with AI](/ai-create/) |
| Connect an external assistant such as Claude or Cursor | [MCP widget](/extensions/) |

## Wiki reference

- [AI providers and model settings](https://github.com/electerm/electerm/wiki/AI-model-config-guide)
- [Generate a bookmark with AI](https://github.com/electerm/electerm/wiki/Create-bookmark-by-AI)
- [Bookmark format for an external AI chat](https://github.com/electerm/electerm/wiki/system-prompt-you-can-use-in-any-LLM-chat-to-create-electerm-bookmark-data)
- [MCP widget usage guide](https://github.com/electerm/electerm/wiki/MCP-Widget-Usage-Guide)

## Blog walkthroughs

- [AI Features in Electerm - Command Help, Smart Bookmarks, Themes and Agent Mode](https://electerm.org/blogs/ai-features-guide/)
- [ai.electerm.org: Free AI in Electerm, No Key to Buy](https://electerm.org/blogs/ai-electerm-org/)
- [Same model name, different weights: when a cheap API relay breaks electerm's agent](https://electerm.org/blogs/same-model-different-weights/)
