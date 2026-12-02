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

经常访问同一台服务器时，可以为它创建 SSH 书签。使用密钥登录时，请参阅 [SSH 密钥内容与路径](https://github.com/electerm/electerm/wiki/SSH-Key-Content-vs-Key-Path)。有关 RDP、VNC、串口等协议的地址格式，请参阅[快速连接参考](https://github.com/electerm/electerm/wiki/quick-connect)。
