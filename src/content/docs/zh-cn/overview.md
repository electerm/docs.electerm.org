---
title: "认识 Electerm"
---

Electerm 把本地终端、远程终端、图形桌面和文件管理器放在标签页里。先确定要操作哪台机器，再选择连接方式。

| 我想做什么 | 从哪里开始 |
| --- | --- |
| 在本机运行命令 | 从新建标签页菜单打开本地终端。在 Unix shell 或 PowerShell 输入 `pwd` 查看当前目录。 |
| 登录远程服务器 | [快速连接](/zh-cn/quick-connect/)适合临时登录；[书签](/zh-cn/bookmarks/)可以保留连接设置。 |
| 传输或编辑远程文件 | 在 SSH 会话打开 [SFTP 文件面板](/zh-cn/files/)。只有 FTP 服务的主机使用 FTP 书签。 |
| 帮同事远程排查问题 | 用 [Electerm Remote](/zh-cn/electerm-remote/) 在局域网内直连，或通过官方免费服务或自建服务器共享桌面。 |
| 操作远程桌面或虚拟机 | 按服务器提供的协议选择 [RDP、VNC 或 SPICE](/zh-cn/desktops/)。 |
| 连接交换机或开发板 | 建立[串口或 Telnet 书签](/zh-cn/consoles/)，按设备要求设置通信参数。 |

## 从终端找到文件，再带回本机

1. 打开启用 SFTP 的 SSH 书签，输入 `hostname` 确认当前主机。
2. 在会话工具栏开启分屏，在远程文件面板进入一个有写权限的目录。传输一个小文本文件，在目标目录确认文件名。
3. 再开一个标签页，在[工作区](/zh-cn/workspaces/)中排列这两个会话，保存布局，下次就能重新连接。
4. 把经常输入的命令存为[快速命令](/zh-cn/quick-commands/)。更换电脑时，通过[导出或同步](/zh-cn/sync/)带走书签。

点击书签侧栏的 **⋮** 可展开书签树或一次打开多个连接。标签栏左侧的**布局**菜单用于排列会话。桌面版还可以[在窗口之间拖动标签页](/zh-cn/workspaces/#在窗口之间拖动标签页)。每个会话都有自己的工具栏，底栏可以打开历史记录和快速命令。

在触控板或触摸屏上用双指捏合或张开，可以缩放整个界面，包括标签栏和侧栏。

## 查找和修改设置

1. 打开**设置 → 通用**或**设置 → 终端**，在**表单**里搜索 `terminalBell` 或“响铃”。搜索结果覆盖这两个页面，并标明每项设置所在的分组。
2. 清空搜索框后，可以使用**跳转到分组**。设置面板分两列显示时，可拖动分隔线为较长的标签留出空间。
3. 要直接编辑配置，切换到**终端 → JSON**，找到 `"scrollOnEraseInDisplay"`。记下原值，再改为 `true`，即可在清屏时保留输出。**编辑过程中，通过校验的修改会立即生效。** 若出现错误提示，按提示修正后回到**表单**核对开关。若要撤销，请恢复原值。

JSON 只显示当前页面支持编辑的字段。从文本中删除某个键会保留该项已保存的值。

想先看实际界面，可观看 [Electerm 使用演示](https://electerm.org/videos/electerm-usage-demo/)。

## Wiki 参考

- [Electerm wiki 首页](https://github.com/electerm/electerm/wiki/Home)

## 博客文章

- [Electerm 介绍 — 免费开源的终端与 SSH 客户端](https://electerm.org/blogs/electerm-introduction/cn/)
- [Electerm 介绍视频——100% AI 生成，从文案到配音](https://electerm.org/blogs/ai-generated-intro-video/cn/)
