---
title: "迁移数据、升级恢复和故障排查"
---

## 移动数据目录

彻底退出 Electerm，包括托盘进程。复制**整个数据根目录**，保留加密密钥和 `users` 目录。启动应用时将 `DATA_PATH` 指向复制后的根目录。打开使用已保存凭据的书签验证，确认可用前保留原件。避免让两个实例同时写入同一份数据库。

| 桌面系统 | 常见数据根目录 |
| --- | --- |
| macOS | `~/Library/Application Support/electerm` |
| Linux | `~/.config/electerm` |
| Windows | `%APPDATA%\electerm` |

## 恢复旧版本数据

历史上的 **1.x → 2.x** 升级如果丢失书签，在旧用户目录寻找 `*.nedb.bak`。先做副本，仅在副本中恢复 `.nedb` 文件名，用相应的 1.x 版本打开副本，导出 JSON，再由 2.x 导入。**2.x → 3.x** 升级前也应备份。3.x 引入了加密变更，2.x 无法读取 3.x 写入的加密记录。

有关启动失败、空白数据目录测试和连接问题的详细步骤，请参见[故障排查](/zh-cn/troubleshooting/)。

## 从故障现象入手

| 现象 | 先检查 |
| --- | --- |
| 窗口无法打开 | 在系统终端运行应用可执行文件，记录第一条报错。核对安装包架构，Linux 上还要核对系统库。 |
| 书签消失 | 写入新数据前先检查数据根目录、用户目录和最近的同步方向。 |
| SSH 空闲断线 | 核对 SSH 保活间隔和服务器空闲策略，见[终端控制](/zh-cn/terminal/)。 |
| Windows 提示 30975 端口不可用 | 检查端口占用或保留范围。下方 Windows 专题记录了 WinNAT 相关案例。 |
| 终端乱码、远程桌面空白或文件面板跳错目录 | 先缩小到一个书签，再检查[编码](/zh-cn/terminal/)、[桌面协议](/zh-cn/desktops/)或[目录跟随](/zh-cn/files/)。 |

报告问题时，附上 Electerm 版本、操作系统、协议、复现步骤和报错原文。提交日志前去掉凭据及私有连接信息。

## Wiki 参考

- [数据目录与启动诊断](https://github.com/electerm/electerm/wiki/Troubleshoot)
- [已知问题](https://github.com/electerm/electerm/wiki/Know-issues)
- [Windows 30975 端口和 WinNAT](https://github.com/electerm/electerm/wiki/In-windows-can-not-access-port-30975-issue)
- [升级到 2.x 后恢复旧书签](https://github.com/electerm/electerm/wiki/Upgrading-from-1.x-to-2.x%3A-Data-Loss-Issue-and-Recovery)
- [从 2.x 迁移到 3.x](https://github.com/electerm/electerm/wiki/Migrate-from-Version-2-to-Version-3)

## 博客文章

- [Electerm 自定义数据目录：用 DATA_PATH 指到任何地方](https://electerm.org/blogs/custom-data-folder/cn/)
