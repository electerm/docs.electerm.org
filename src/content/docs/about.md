---
title: "About Electerm"
description: What Electerm is, which systems it runs on, and what it can do.
---

Electerm is a free, open-source terminal and file manager that speaks SSH, SFTP, FTP, Telnet, serial port, RDP, VNC and SPICE in one app. It opens local shells, remote terminals, graphical desktops and file browsers in tabs, on desktop, mobile and the web. The source code is on [GitHub](https://github.com/electerm/electerm), and the project is maintained in the open with community translations and [sponsors](/sponsors/).

## One app, many protocols

| I want to… | Electerm provides |
| --- | --- |
| Run commands on this computer | Local terminals with your own shell and starting directory. |
| Sign in to a server | [SSH](/quick-connect/) with password, key, agent or certificate auth, jump hosts and tunnels. |
| Move or edit a remote file | An [SFTP/FTP file manager](/files/) beside the shell, with drag-and-drop and double-click editing. |
| See a remote desktop | Use [Electerm Remote](/electerm-remote/) over the internet or a trusted LAN, or connect to an [RDP, VNC or SPICE](/desktops/) server. |
| Talk to a switch or board | [Serial and Telnet consoles](/consoles/) with configurable line settings. |
| Let AI help | [AI chat and agent mode](/ai/) for command help, generated bookmarks and themes, and tasks run in the terminal. |

## Runs where you work

Cross-platform support is one of Electerm's strengths. Besides mainstream Windows, macOS, Linux, Android, HarmonyOS and iOS, Electerm also supports older systems — Ubuntu 18, Windows 7, macOS 10+ — and special Chinese Linux distributions such as UOS and Kylin, LoongArch (both old-world and new-world), RISC-V (riscv64) and PowerPC 64-bit little-endian (ppc64le) Linux.

| Platform | Support |
| --- | --- |
| Windows | Windows 7 and later, x64 and ARM64. Installer, MSI, portable and store builds. |
| macOS | macOS 10.15 and later, Intel and Apple Silicon. DMG and Homebrew. |
| Linux | x64, ARM64, ARMv7, LoongArch64, RISC-V 64 and ppc64le. deb, rpm, snap, AppImage and tar.gz; legacy builds for glibc older than 2.34 (UOS, Kylin, Ubuntu 18). |
| Android | Google Play and APKs for arm64-v8a, armeabi-v7a and x86_64. |
| HarmonyOS | AppGallery. |
| iOS | App Store. |
| Browser | [Electerm Online](https://cloud.electerm.org/) hosted service, or self-hosted [electerm-web](/editions/). |

Check your CPU and glibc against the release files before installing on an older distribution; see [Install Electerm](/install/) for package managers and mirrors.

## What else is in the box

- **Secure connections.** Public-key and password authentication, global and per-session proxy, SSH tunneling, agent forwarding, port forwarding, X11 forwarding and connection hopping.
- **AI assistant.** Works with OpenAI Chat Completions, OpenAI Responses and Anthropic Messages APIs. Generate and explain commands, write scripts, create bookmarks from natural language, and run tasks in [agent mode](/ai/).
- **Multi-tab work.** Split panes, [workspaces](/workspaces/) that restore a set of sessions, batch input to several terminals, and a [monitor bar](/monitor/) for host CPU, memory, disk and network.
- **Quick commands and automation.** [Reusable command steps](/quick-commands/) and [output triggers](/automation/).
- **Themes and customization.** UI and terminal themes, background images, transparent windows on macOS and Windows, custom CSS and a global show/hide hotkey (default Ctrl+2).
- **File transfer in the shell.** Zmodem (rz/sz) and Trzsz (trz/tsz), compatible with tmux.
- **Sync.** Bookmarks, themes and quick commands sync through GitHub/Gitee secret gists, WebDAV or a [custom server](/sync/).
- **Extensions.** [Widgets and an MCP server](/extensions/) for external AI assistants, plus deep links such as `ssh://user@host:22`.
- **Your language.** 14+ languages via community translations in [electerm-locales](https://github.com/electerm/electerm-locales).

## Where to go next

- New here? [Find your way around](/overview/), then [install](/install/) and [open an SSH session](/quick-connect/).
- Watch the [usage demo](https://electerm.org/videos/electerm-usage-demo/) or browse the [video library](https://electerm.org/videos/).
- Read the [introduction blog post](https://electerm.org/blogs/electerm-introduction/) for the project's story.

## Blog walkthroughs

- [Introducing Electerm - Free Open-Source Terminal and SSH Client](https://electerm.org/blogs/electerm-introduction/)
- [How to Install and Set Up Electerm on Windows, macOS, Linux, Android and iOS](https://electerm.org/blogs/install-electerm/)