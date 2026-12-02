---
title: "AI chat and agent"
description: Ask questions, generate commands, and let the agent run tasks in your terminals.
---

Electerm's AI lives in a side panel next to your sessions, with two modes: **Ask** for chat and **Agent** for tasks the AI carries out itself. Configure a model once ([Connect an AI model](/ai-setup/)), then use it everywhere: the chat panel, the bookmark, theme and quick-command editors, and agent mode.

> Text you send to a remote model travels over the internet and may be logged by the provider. Never paste real passwords, private keys or API secrets into AI prompts unless you run a local or trusted model.

## Ask mode: chat beside the terminal

Open the AI panel and stay in **Ask** mode to:

- **Generate commands and scripts.** Describe the goal and your shell; the answer arrives as markdown. Every code block has **Copy** and **Run in terminal** buttons — run sends it to the tabs you pick in the panel's terminal selector.
- **Explain output.** Select text in a terminal, right-click and choose **explain with AI**, or paste output into the chat.
- **Fix errors.** Paste the failing command and its stderr for a corrected version.
- **Attach context.** Use the paperclip button or drag-and-drop: images (png/jpg/webp/gif, up to 5 MB per message) and text files (up to 100 KB per message).

Chats are kept as sessions you can reload, rename or delete. A context indicator shows how much of the model's window the conversation uses; turn on **Auto compress** (or press **compress**) to summarize old turns before the window fills up. The stop button cancels a running answer.

The command-suggestions dropdown in a terminal also has a **get AI suggestions** button; suggestions are cached locally to save API calls.

## Agent mode: AI that acts

Switch the panel to **Agent** and describe a task. The agent plans steps, runs commands in a terminal, reads the output and continues, asking your permission before acting. It can also change settings, create themes, quick commands and bookmarks, move files over SFTP, and manage background tasks. See [Run tasks with agent mode](/ai-agent/) for the approval controls and the full tool list.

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