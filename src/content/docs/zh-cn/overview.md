---
title: "认识 Electerm"
---

Electerm 把本地终端、远程终端、图形桌面和文件管理器放在标签页里。先确定要操作哪台机器，再选择连接方式。

| 我想做什么 | 从哪里开始 |
| --- | --- |
| 在本机运行命令 | 从新建标签页菜单打开本地终端。在 Unix shell 或 PowerShell 输入 `pwd` 查看当前目录。 |
| 登录远程服务器 | [快速连接](/zh-cn/quick-connect/)适合临时登录；[书签](/zh-cn/bookmarks/)可以保留连接设置。 |
| 传输或编辑远程文件 | 在 SSH 会话打开 [SFTP 文件面板](/zh-cn/files/)。只有 FTP 服务的主机使用 FTP 书签。 |
| 操作远程桌面或虚拟机 | 按服务器提供的协议选择 [RDP、VNC 或 SPICE](/zh-cn/desktops/)。 |
| 连接交换机或开发板 | 建立[串口或 Telnet 书签](/zh-cn/consoles/)，按设备要求设置通信参数。 |

## 从终端找到文件，再带回本机

1. 打开启用 SFTP 的 SSH 书签，输入 `hostname` 确认当前主机。
2. 在会话工具栏打开分栏视图，在远程文件面板进入一个有写权限的目录。传输一个小文本文件，在目标目录确认文件名。
3. 再开一个标签页，在[工作区](/zh-cn/workspaces/)中排列这两个会话，保存布局，下次就能重新连接。
4. 把经常输入的命令存为[快速命令](/zh-cn/quick-commands/)。更换电脑时，通过[导出或同步](/zh-cn/sync/)带走书签。

侧栏存放书签。会话上方的工具栏随协议变化；终端底部可以打开历史记录和快速命令。需要在多个标签页复用的配置集中在设置里。

想先看实际界面，可观看 [Electerm 使用演示](https://electerm.org/videos/electerm-usage-demo/)。

## Wiki 参考

- [Electerm wiki 首页](https://github.com/electerm/electerm/wiki/Home)

## 博客文章

- [Electerm 介绍 — 免费开源的终端与 SSH 客户端](https://electerm.org/blogs/electerm-introduction/cn/)
- [Electerm 介绍视频——100% AI 生成，从文案到配音](https://electerm.org/blogs/ai-generated-intro-video/cn/)
