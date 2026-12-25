---
title: "Create bookmarks, themes and quick commands with AI"
description: Describe what you want in plain language and review the generated result before saving.
---

The bookmark, theme and quick-command editors each have an AI tab. Describe the host, the colors or the steps, let the model draft the fields, then review and save. [Agent mode](/ai-agent/) can create the same items on request while working on a task.

> Descriptions you send go to the configured AI provider. Never include real passwords, private keys, passphrases or API keys in a description unless you run a local or trusted model. Add real credentials in the bookmark's authentication form afterwards.

## Create a bookmark from a description

1. On the new-bookmark screen, click **create bookmark by AI**.
2. Describe the machine in plain language, for example:

   ```text
   SSH to 192.168.0.10 as admin, forward remote port 5900
   to local 5900, start in /home/admin, use the ssh-agent, and add a
   tunnel 127.0.0.1:8080 → remote 10.0.0.5:80.
   ```

3. Press **Generate**. A modal shows the pretty-printed bookmark JSON: edit it directly, **Copy** it, or **Download** it as a file.
4. Click **Confirm** to create the bookmark. If the model returned an array, several bookmarks are created in batch.

Prefer an external chat such as ChatGPT or Claude? Use the [portable system prompt](https://github.com/electerm/electerm/wiki/system-prompt-you-can-use-in-any-LLM-chat-to-create-electerm-bookmark-data) to get the same JSON schema, or the hosted [bookmark generator](https://ai.electerm.org/bookmark-generator/) — no install needed.

For existing bookmarks, use [Agent mode](/ai-agent/) to edit one field across several entries. Review the selected bookmarks before approving changes.

## Draft a theme

Open **Settings → UI Themes**, edit or create a theme, and use the **AI** tab beside **Color picker** and **Text editor**. Describe the look — "solarized dark with amber accents, high-contrast cursor" — and the generated palette lands in the text editor for review.

A theme is plain text `key=value` lines: UI colors such as `main`, `primary` and `error`, plus terminal colors prefixed `terminal:` (foreground, background, cursor, selection and the 16 ANSI colors). Fine-tune with the color picker, then **save and apply**. **Export** downloads a `.txt` file; the import button reads the same format, so themes are easy to share. The built-in catalog includes the iTerm2 color schemes, and [theme.electerm.org](https://theme.electerm.org/) offers live preview and AI creation in the browser.

## Draft a quick command

In the quick-command form, open the **create with AI** tab and describe the routine — "show disk usage, then the top five memory processes". The model returns a name and ordered steps, written back into the form for review.

Steps can type a **command** (with delay and Enter options), send a **key**, **wait for text** with a timeout, or **ask for input** at run time. Command text supports `{{clipboard}}`, `{{time}}` and `{{date}}` templates. Add labels to group commands and a shortcut for a frequent one. A quick command created by AI is saved, never run automatically — see [Save a quick command](/quick-commands/) for running and recording.

## Wiki reference

- [Generate a bookmark with AI](https://github.com/electerm/electerm/wiki/Create-bookmark-by-AI)
- [Bookmark format for an external AI chat](https://github.com/electerm/electerm/wiki/system-prompt-you-can-use-in-any-LLM-chat-to-create-electerm-bookmark-data)
- [Quick command steps, recording and groups](https://github.com/electerm/electerm/wiki/quick-commands)
- [Quick command templates](https://github.com/electerm/electerm/wiki/quick-command-templates)

## Blog walkthroughs

- [AI Features in Electerm - Command Help, Smart Bookmarks, Themes and Agent Mode](https://electerm.org/blogs/ai-features-guide/)
- [Electerm Theme Editor: Design a Theme, Watch It Repaint](https://electerm.org/blogs/theme-editor/)
- [Quick Commands: One Button, Four Steps](https://electerm.org/blogs/quick-command-steps/)
