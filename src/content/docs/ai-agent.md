---
title: "Run tasks with agent mode"
description: Let the AI run commands, change settings and manage files, with approval controls.
---

In the AI panel, switch from **Ask** to **Agent** and describe a task — for example, "find what is filling /var on this host and show me the biggest directories". The agent plans shell steps, runs them in a terminal, reads the output and continues until the task is done or it needs you. A run takes at most 150 tool steps; the stop button cancels it.

Before you start, [connect a model](/ai-setup/) whose provider supports tool calling. If chat works but the agent cannot call tools, check the API format and the provider's tool support — the same model name at different providers can behave differently.

## Approve what the agent does

The approval-mode selector next to the mode switch has two settings:

- **Manual approval** (default): every acting tool call opens an **Agent · permission** dialog showing the tool, the target tab and host, the exact command, and other arguments with credentials redacted. Choose **ok** to run it or **cancel** to stop the whole run. The target tab is fixed when the dialog opens, so it cannot change under you while you decide.
- **Auto approval**: acting tools run without the dialog. Use it only on sessions where you trust the task.

Two ways to pre-approve work in manual mode:

- The dialog offers **Always allow this exact command in all terminals** for clean single-line commands that do not touch sensitive paths.
- In the AI settings, **Allowed commands (one per line)** holds up to 200 exact command strings that run without asking.

Read-only work never asks: listing settings, tabs and bookmarks, reading terminal output and status, browsing SFTP, and reading background-task logs are auto-approved. A per-shell classifier also recognizes read-only commands such as `pwd`, `whoami`, `uname -a`, `df -h`, `ps aux` and safe `cat`/`head`/`tail` of non-sensitive files, and lets them through in POSIX shells, cmd.exe and PowerShell.

Approval mode and the allowlist are stored on this device only; they are not synced.

## What the agent can do

| Area | Tools | Notes |
| --- | --- | --- |
| Run commands | `send_terminal_command`, `get_terminal_output`, `get_terminal_status`, `cancel_terminal_command`, `set_terminal_keepalive`, `open_local_terminal` | A sent command waits up to 30 s for the shell to go idle and returns the last 100 lines. Cancel sends Ctrl+C. Keepalive sends a newline on idle. |
| Background tasks | `run_background_command`, `get_background_task_status`, `get_background_task_log`, `cancel_background_task` | Long jobs run detached (nohup) and return a task ID the agent can poll, read or kill. |
| Tabs and connections | `list_tabs`, `get_active_tab`, `switch_tab`, `close_tab`, `list_bookmarks`, `open_bookmark`, `open_tab`, `add_bookmark`, `export_bookmarks` | Open a saved bookmark or connect directly without saving. Export opens the in-app export panel for you to confirm; credentials are never returned to the model. |
| Files over SFTP | `sftp_list`, `sftp_stat`, `sftp_read_file`, `sftp_upload`, `sftp_download`, `sftp_del`, `sftp_transfer_list`, `sftp_transfer_history` | Needs an SSH or FTP tab. Reading sensitive paths requires approval; deletes always do. |
| Settings | `list_settings`, `update_setting` | Discover editable settings, then change one at a time, validated against the settings catalog — theme, fonts, terminal behavior, monitor bar, shortcuts, sync and more. |
| Create items | `add_theme`, `add_quick_command`, `add_bookmark` | Saves a [theme, quick command or bookmark](/ai-create/) for your review. A created quick command is never run automatically. |

Bookmarks can be created for every connection type: SSH, Telnet, serial, VNC, RDP, FTP, web, local terminal and SPICE.

## Work safely

- Start with read-only recon ("check disk usage and report") before letting the agent change things.
- Check the target tab and host in every approval dialog; the agent acts on the session you had active when the step was proposed.
- Keep real credentials out of prompts. The agent redacts credential fields in the dialog, but anything you type into chat goes to the provider.
- Review created items — themes, quick commands, bookmarks — before applying or running them.

## Wiki reference

- [AI providers and model settings](https://github.com/electerm/electerm/wiki/AI-model-config-guide)
- [MCP widget usage guide](https://github.com/electerm/electerm/wiki/MCP-Widget-Usage-Guide) — expose similar capabilities to an external assistant

## Blog walkthroughs

- [AI Features in Electerm - Command Help, Smart Bookmarks, Themes and Agent Mode](https://electerm.org/blogs/ai-features-guide/)
- [Same model name, different weights: when a cheap API relay breaks electerm's agent](https://electerm.org/blogs/same-model-different-weights/)