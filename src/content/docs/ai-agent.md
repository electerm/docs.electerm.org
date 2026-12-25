---
title: "Run tasks with agent mode"
description: Let the AI run commands, change settings and manage files, with approval controls.
---

In the AI panel, switch from **Ask** to **Agent** and describe a task — for example, "find what is filling /var on this host and show me the biggest directories". The agent plans shell steps, runs them in a terminal, reads the output and continues until the task is done or it needs you. A run takes at most 150 tool steps; the stop button cancels it.

Before you start, [connect a model](/ai-setup/) whose provider supports tool calling. If chat works but the agent cannot call tools, check the API format and the provider's tool support — the same model name at different providers can behave differently.

## Approve what the agent does

Choose **Manual approval** (default) or **Auto approval** next to the mode switch. Use automatic approval only for tasks and sessions you trust.

| Action | Manual approval | Auto approval |
| --- | --- | --- |
| List bookmarks, inspect a group or read terminal status | Runs immediately | Runs immediately |
| Edit a bookmark, delete an SFTP file or read a sensitive SFTP path | Asks first | Can run immediately |
| Delete matching bookmarks with `delete_bookmarks` | Requires confirmation | Requires confirmation |

In **Agent · permission**, check the tool, arguments and target. The agent can target a background tab by ID. If a terminal command omits the tab ID, Electerm uses the tab active when it prepares the dialog. Switching tabs while the dialog is open leaves the target unchanged. Credential fields are masked. Choose **OK** to proceed or **Cancel** to stop the run.

In manual mode, the agent can list settings, tabs, bookmarks and SFTP directories or read terminal output, status and background-task logs without asking. It also recognizes certain read-only commands at an idle shell prompt. Examples include `pwd` and `df -h` in Bash or Zsh, `ver` in cmd.exe and `Get-Location` in PowerShell.

To pre-approve a specific command, choose **Always allow this exact command in all terminals** when offered, or add it under **Settings → AI → Agent → Allowed commands (one per line)**. The list holds up to 200 single-line commands. Matching is exact, and commands that reference sensitive paths can still prompt. Electerm keeps the approval mode and allowlist on this device only.

## Edit or delete multiple bookmarks

1. [Export a backup](/bookmarks/), then ask, “List only SSH bookmarks directly inside Staging. Show me their names and whether SFTP is enabled. Make no changes.”
2. Check the list. For a batch edit, ask, “Enable SFTP on those bookmarks and leave the other fields alone.” The agent edits one bookmark at a time. In manual mode, review each change. For a list field such as connection hops, the new list replaces every entry, including any saved credentials.
3. To remove obsolete entries, specify the exact bookmarks, category or connection type. A category filter includes **direct members only**. A type alone can match across all categories. The agent combines filters and shows the count and matching entries before deletion. Cancel if any target is wrong. Categories and subcategories remain in place.

## Get notified when the agent finishes

Under **Settings → AI → Agent**, turn on **Notify me when the Agent finishes in the background** and allow desktop notifications. Choose whether to play a sound. Switch to another application while the agent works. When a reply is ready and Electerm is out of focus, click the notification to reopen that chat. For a detached shell job, ask the agent to check its task ID for the job’s actual status.

## What the agent can do

| Area | Tools | Notes |
| --- | --- | --- |
| Run commands | `send_terminal_command`, `get_terminal_output`, `get_terminal_status`, `cancel_terminal_command`, `set_terminal_keepalive`, `open_local_terminal` | A sent command waits up to 30 s for the shell to go idle and returns the last 100 lines. Cancel sends Ctrl+C. Keepalive sends a newline on idle. |
| Background tasks | `run_background_command`, `get_background_task_status`, `get_background_task_log`, `cancel_background_task` | Long jobs run detached (nohup) and return a task ID the agent can poll, read or kill. |
| Tabs and connections | `list_tabs`, `get_active_tab`, `switch_tab`, `close_tab`, `list_bookmarks`, `open_bookmark`, `open_tab`, `add_bookmark`, `export_bookmarks` | Open a saved bookmark or connect directly without saving. Export opens the in-app export panel for you to confirm; credentials are never returned to the model. |
| Manage bookmarks | `list_bookmark_groups`, `get_bookmark_edit_schema`, `edit_bookmark`, `delete_bookmarks` | Check membership and editable fields, edit by ID, or review a filtered deletion. |
| Files over SFTP | `sftp_list`, `sftp_stat`, `sftp_read_file`, `sftp_upload`, `sftp_download`, `sftp_del`, `sftp_transfer_list`, `sftp_transfer_history` | Needs an SSH or FTP tab. Check the approval mode before deleting files or reading sensitive paths. |
| Settings | `list_settings`, `update_setting` | Discover editable settings, then change one at a time, validated against the settings catalog — theme, fonts, terminal behavior, monitor bar, shortcuts and sync. Command execution fields are excluded. |
| Create items | `add_theme`, `add_quick_command`, `add_bookmark` | Saves a [theme, quick command or bookmark](/ai-create/) for your review. A created quick command is never run automatically. |

Bookmarks can be created for every connection type: SSH, Telnet, serial, VNC, RDP, FTP, web, local terminal and SPICE.

## Work safely

- Start with a read-only request ("check disk usage and report") before letting the agent change things.
- Check the tab and host shown in the approval dialog. If either is wrong, cancel and specify the intended session in a new request.
- Keep real credentials out of prompts. The agent redacts credential fields in the dialog, but anything you type into chat goes to the provider.
- Review created items — themes, quick commands, bookmarks — before applying or running them.

## Wiki reference

- [AI providers and model settings](https://github.com/electerm/electerm/wiki/AI-model-config-guide)
- [MCP widget usage guide](https://github.com/electerm/electerm/wiki/MCP-Widget-Usage-Guide) — expose similar capabilities to an external assistant

## Blog walkthroughs

- [AI Features in Electerm - Command Help, Smart Bookmarks, Themes and Agent Mode](https://electerm.org/blogs/ai-features-guide/)
- [Same model name, different weights: when a cheap API relay breaks electerm's agent](https://electerm.org/blogs/same-model-different-weights/)
