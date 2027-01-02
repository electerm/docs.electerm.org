---
title: 通过 SSH 连接
description: 使用快速连接打开远程终端。
---

临时登录服务器时，可以使用**快速连接**。准备好服务器主机名和用户名。如果 SSH 服务使用自定义端口，还需要知道端口号。

1. 打开带闪电图标的**快速连接**。
2. 输入连接地址，将示例中的用户名和主机名换成自己的。
   ```text
   ssh://alex@server.example.com
   ```
3. 按 **Enter**，根据提示完成身份验证。随后即可在新终端标签页中操作远程主机。

## 指定端口

在主机名后加上冒号和端口号。例如，服务监听 2222 端口时，输入 `ssh://alex@server.example.com:2222`。

## 保存常用连接

经常访问同一台服务器时可创建[书签](/zh-cn/bookmarks/)。使用密钥时，请选择对应的 [SSH 验证方式](/zh-cn/ssh-auth/)。快速连接也接受其他协议地址，例如 `rdp://pc.example.com:3389` 或 `serial://COM3?baudRate=9600`。

要在已连接的 SSH 会话中再开一个 shell，右键点击标签页。如果菜单中有**使用当前连接打开新标签页**，选择它即可复用已通过验证的连接，无需再次进行多因素认证。要在登录成功后自动创建书签，可在提示框中选择[保存密码](/zh-cn/ssh-auth/#保存登录时输入的密码)。

快速连接地址不能启用 X11 转发、SSH 代理转发或在 SSH 服务器上监听的隧道。请在可信的 [SSH 书签](/zh-cn/ssh-network/)中手动配置。

## 连接共享桌面

将完整的 [Electerm Remote 邀请链接](/zh-cn/electerm-remote/)粘贴到**快速连接**。通过互联网连接时，核对服务器地址后输入对方另行发送的密码。局域网临时链接已包含密码，请勿公开分享。

## Wiki 参考

- [快速连接的地址与选项](https://github.com/electerm/electerm/wiki/quick-connect)

## 博客文章

- [Electerm 先存书签再连接：为什么 SSH/Telnet/VNC 都要书签，什么时候用快捷连接](https://electerm.org/blogs/bookmark-quick-connect/cn/)
