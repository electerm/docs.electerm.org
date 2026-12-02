---
title: "使用 RDP、VNC、SPICE 或网页标签"
---

## 连接 Windows 桌面

新建 **RDP** 书签，输入电脑的主机名、RDP 端口（通常为 3389）和账号，按服务器要求设置网络级别身份验证。保存并打开。在 Windows 上，可在身份验证标签勾选**使用本地 RDP 客户端打开**，由系统的远程桌面连接程序在独立窗口登录。旧服务器或需要系统客户端特性的场景可以尝试此方式。

在内置 RDP 标签中，点击**上传**选择本机文件。图标闪烁后，在远程桌面的目标目录粘贴。下载时顺序相反：先在远程桌面复制文件，等**下载**图标闪烁，再点击选择本地保存位置。此流程使用 RDP 剪贴板通道，需要服务器允许剪贴板重定向。

## 选择 VNC 或 SPICE

- **VNC**：填写 VNC 服务器主机、端口和凭据。只观看时开启**仅查看**；需要适配窗口时开启缩放。网络较慢可降低画质再试。验证失败时核对服务端支持的验证类型。
- **SPICE**：用于虚拟机图形控制台。可导入平台生成的 `.vv` 文件，也可以手动填写主机和端口。使用 TLS 时按平台信息填写 CA 证书和证书主体；连接票据过期时回到虚拟化平台重新获取。
- **网页**：新建 Web 书签，填写完整 HTTP 或 HTTPS 地址，可与主机书签放在同一分类中。作为固定仪表板时可以隐藏地址栏。

## Wiki 参考

- [通过 RDP 剪贴板传输文件](https://github.com/electerm/electerm/wiki/RDP-File-Transfer)
- [RDP 服务端兼容说明](https://github.com/electerm/electerm/wiki/RDP-Limitation)
- [VNC 已知兼容性问题](https://github.com/electerm/electerm/wiki/VNC%E2%80%90session%E2%80%90known%E2%80%90issues)

## 博客文章

- [从 electerm 书签打开 Windows 远程桌面](https://electerm.org/blogs/windows-local-rdp/cn/)
