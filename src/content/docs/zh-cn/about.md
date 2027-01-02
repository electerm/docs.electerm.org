---
title: "关于 Electerm"
description: Electerm 是什么、支持哪些系统、能做什么。
---

Electerm 是一款免费开源的终端与文件管理器，集 SSH、SFTP、FTP、Telnet、串口、RDP、VNC、Spice 客户端于一体。它以标签页形式打开本地终端、远程终端、远程桌面和文件浏览器，覆盖桌面、移动端和网页。源代码托管在 [GitHub](https://github.com/electerm/electerm)，项目以开放方式维护，依靠社区翻译和[赞助商](/zh-cn/sponsors/)持续成长。

## 一个应用，多种协议

| 我想… | Electerm 提供 |
| --- | --- |
| 在本机执行命令 | 本地终端，使用自己的 shell 和起始目录。 |
| 登录服务器 | [SSH](/zh-cn/quick-connect/)，支持密码、密钥、agent、证书认证、跳板机和隧道。 |
| 传输或编辑远程文件 | 终端旁的 [SFTP/FTP 文件管理器](/zh-cn/files/)，支持拖放和双击编辑。 |
| 查看远程桌面 | 通过互联网或可信局域网使用 [Electerm Remote](/zh-cn/electerm-remote/)，或连接 [RDP、VNC 或 SPICE](/zh-cn/desktops/) 服务器。 |
| 配置交换机或开发板 | [串口和 Telnet 控制台](/zh-cn/consoles/)，可配置线路参数。 |
| 让 AI 帮忙 | [AI 聊天与智能体](/zh-cn/ai/)：命令辅助、生成书签和主题、在终端中执行任务。 |

## 在你工作的地方运行

跨平台是 Electerm 的优势之一。除主流的 Windows、macOS、Linux、Android、HarmonyOS、iOS 外，Electerm 还支持较旧的系统——Ubuntu 18、Windows 7、macOS 10+，以及统信 UOS、银河麒麟等国产 Linux 发行版，龙芯 LoongArch（新旧世界均支持）、RISC-V（riscv64）和 PowerPC 64 位小端（ppc64le）Linux。

| 平台 | 支持情况 |
| --- | --- |
| Windows | Windows 7 及更高版本，x64 与 ARM64。安装包、MSI、便携版和应用商店版本。 |
| macOS | macOS 10.15 及更高版本，Intel 与 Apple Silicon。DMG 和 Homebrew。 |
| Linux | x64、ARM64、ARMv7、LoongArch64、RISC-V 64、ppc64le。deb、rpm、snap、AppImage、tar.gz；为 glibc 低于 2.34 的系统（UOS、麒麟、Ubuntu 18）提供 legacy 构建。 |
| Android | Google Play 和 APK（arm64-v8a、armeabi-v7a、x86_64）。 |
| HarmonyOS | 华为应用市场。 |
| iOS | App Store。 |
| 浏览器 | [Electerm Online](https://cloud.electerm.org/) 托管服务，或自托管 [electerm-web](/zh-cn/editions/)。 |

在较旧的发行版上安装前，先核对 CPU 架构和 glibc 版本与安装包是否匹配；包管理器和镜像见[安装 Electerm](/zh-cn/install/)。

## 还有哪些能力

- **安全连接。** 公钥和密码认证、全局及会话级代理、SSH 隧道、agent 转发、端口转发、X11 转发、连接跳转。
- **AI 助手。** 兼容 OpenAI Chat Completions、OpenAI Responses 和 Anthropic Messages 接口。生成和解释命令、编写脚本、用自然语言创建书签，并在[智能体模式](/zh-cn/ai/)下执行任务。
- **多标签协作。** 分屏窗格、一键恢复一组会话的[工作区](/zh-cn/workspaces/)、向多个终端批量输入、查看主机 CPU/内存/磁盘/网络的[监控栏](/zh-cn/monitor/)。
- **快速命令与自动化。** [可复用的命令步骤](/zh-cn/quick-commands/)和[输出触发器](/zh-cn/automation/)。
- **主题与个性化。** UI 与终端主题、背景图片、macOS 和 Windows 上的透明窗口、自定义 CSS、全局显示/隐藏快捷键（默认 Ctrl+2）。
- **shell 内文件传输。** Zmodem（rz/sz）和 Trzsz（trz/tsz），兼容 tmux。
- **同步。** 书签、主题和快速命令可通过 GitHub/Gitee 私密 gist、WebDAV 或[自定义服务器](/zh-cn/sync/)同步。
- **扩展。** 面向外部 AI 助手的[小组件和 MCP 服务](/zh-cn/extensions/)，以及 `ssh://user@host:22` 等深度链接。
- **你的语言。** 社区在 [electerm-locales](https://github.com/electerm/electerm-locales) 维护 14+ 种语言翻译。

## 接下来

- 初次使用？先[熟悉界面](/zh-cn/overview/)，再[安装](/zh-cn/install/)并[打开一个 SSH 会话](/zh-cn/quick-connect/)。
- 观看[使用演示](https://electerm.org/videos/electerm-usage-demo/)或浏览[视频库](https://electerm.org/videos/)。
- 阅读[介绍文章](https://electerm.org/blogs/electerm-introduction/cn/)了解项目的故事。

## 博客文章

- [Electerm 介绍 — 免费开源的终端与 SSH 客户端](https://electerm.org/blogs/electerm-introduction/cn/)
- [在 Windows、macOS、Linux、Android 和 iOS 上安装和配置 Electerm](https://electerm.org/blogs/install-electerm/cn/)