---
title: 故障排查
description: 在保留已有设置的前提下，排查 Electerm 启动、连接和数据问题。
---

## Electerm 无法打开

先彻底退出 Electerm，包括托盘进程。然后在系统终端运行可执行文件，记录第一条错误。请使用实际安装路径：

| 系统 | 示例 |
| --- | --- |
| macOS | `/Applications/electerm.app/Contents/MacOS/electerm` |
| Linux | 如果程序在 PATH 中，运行 `electerm`；否则用完整路径运行解压后的可执行文件或 AppImage |
| Windows（PowerShell） | `& 'C:\path\to\electerm.exe'` |

检查[安装包](/zh-cn/install/)是否符合操作系统和 CPU 架构。如果在 Ubuntu 或 WSL 中开发，且 `npm run app` 提示缺少 `libatk1.0.so.0` 或 `libgtk-3.so.0` 等库，请为当前发行版及其版本安装提供相应库的运行时软件包。[Wiki 中的旧示例](https://github.com/electerm/electerm/wiki/Troubleshoot#dev-in-ubuntu)针对 WSL 2 中的 Ubuntu。

## 使用空白数据目录测试

用空白数据目录确认问题是否与已保存的数据有关。即使 Electerm 无法启动，也不要删除原目录。

1. 彻底退出 Electerm。备份整个数据根目录，包括加密密钥和 `users` 目录。默认位置见[数据恢复](/zh-cn/recovery/)；实际路径可能因安装方式或配置而异。
2. 启动时用 [`DATA_PATH`](https://electerm.org/blogs/custom-data-folder/cn/) 指向另一个空目录。测试期间不要开启同步。测试实例不会加载原有书签和设置。
3. 退出测试实例，不再使用临时路径，按平时的方式启动即可回到原数据。如果仅原数据出现故障，请保留备份并参照[数据恢复](/zh-cn/recovery/)，不要直接删除数据库文件。

默认情况下，用户数据位于数据根目录下的 `users/default_user`。Wiki 提到的 `electerm_data.db` 和旧版 `electerm.data.nedb` 是数据文件，不是可以随意清理的缓存。

## 连接与会话问题

| 现象 | 检查项 |
| --- | --- |
| Windows 提示本地 30975 端口不可用 | 检查端口是否被其他进程占用或被 Windows 保留。[WinNAT Wiki 记录](https://github.com/electerm/electerm/wiki/In-windows-can-not-access-port-30975-issue)只适用于一种历史案例，不是通用修复。 |
| SSH 空闲后断开 | 核对 SSH 保活间隔和服务器的空闲策略，参见[终端控制](/zh-cn/terminal/)及 Wiki 的[已知问题](https://github.com/electerm/electerm/wiki/Know-issues)。 |
| 本地终端不可用（`node-pty`） | 点击常驻警告中的下载链接。重新安装前，核对[安装包](/zh-cn/install/)是否适合本机操作系统、CPU 架构和系统库。 |
| SSH 能用，但 SFTP 面板连接失败 | 可继续使用终端。检查书签是否启用 SFTP，确认服务器允许当前账号使用 SFTP 子系统。如果只限制了 `exec`，仍可[通过 SFTP 下载文件夹](/zh-cn/files/#从受限服务器下载文件夹)。 |
| 终端文字乱码 | SSH 会话请检查[编码和 ENV:LANG](/zh-cn/terminal/)。串口设备请核对通信参数，尝试切换[串口编码](/zh-cn/consoles/#排查串口乱码)。 |
| 同步时提示接近或超过上限 | 在其他设备下载前，先查看同步是否成功。2 MiB 上传检查和存储预警的区别见[上传和存储限制](/zh-cn/sync/#检查上传和存储限制)。 |
| Electerm Remote 邀请无法使用 | 含 `/join/` 的链接只能尝试连接一次，请让主机重新发送新链接和密码。检查[免费服务器限制](/zh-cn/electerm-remote/#免费服务器限制)或[网络与主机权限](/zh-cn/electerm-remote/#无法连接或操作桌面时)。 |
| RDP、VNC 或 SPICE 桌面空白 | 检查[远程桌面协议及书签设置](/zh-cn/desktops/)。 |
| 文件面板跟随到错误目录 | 检查[目录跟随设置](/zh-cn/files/)。 |
| 找不到已保存的书签 | 写入新数据前先确认数据根目录、用户目录和同步方向，参见[数据恢复](/zh-cn/recovery/)。 |

## 报告可复现的问题

请提供 Electerm 版本、操作系统、连接协议（如适用）、复现步骤及报错原文。分享终端输出或日志前，删除凭据和私有连接信息。可复现的故障请[提交 GitHub Issue](https://github.com/electerm/electerm/issues/new/choose)，使用或配置问题可以到 [Discussions](https://github.com/electerm/electerm/discussions) 交流。

本文根据 Electerm Wiki 的[故障排查](https://github.com/electerm/electerm/wiki/Troubleshoot)整理。
