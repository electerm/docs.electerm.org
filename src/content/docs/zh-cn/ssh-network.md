---
title: "通过跳板连接、转发端口和显示图形程序"
---

## 经网关到达目标主机

SSH 书签的主机栏填写最终目标。在**连接跳转**中按连接顺序添加中间主机，分别填写各自的账号和验证方式。由左向右核对路径预览：本机、第一个网关、下一个网关、目标。使用 1.50.65 之前的旧书签时尤其要检查顺序。保存并连接，运行 `hostname` 确认最终主机。

在代理栏填写代理地址，例如 `https://proxy.example.com:3128` 或 `socks5://127.0.0.1:1080`。Electerm 支持 HTTP 和 HTTPS 代理，`socks://` 按 SOCKS5 处理。仅一个书签需要代理时，使用会话级设置。

**代理命令**通过本地连接程序提供 SSH 传输。使用 NetBird 时，先确认桌面端可以运行 NetBird 客户端并完成身份验证，再测试书签。

## 通过当前 SSH 会话预览服务

假设开发服务运行在 SSH 服务器的 3000 端口。在已连接标签页点击插头图标，选择**新建 SSH 隧道 → L→R**。本地地址填 `127.0.0.1`，端口选未占用的 8080；远程主机和端口分别填 `127.0.0.1` 和 `3000`。启动后在本机浏览器打开 `http://127.0.0.1:8080`。停止该行即可释放端口。需要每次重连自动启动时，把隧道保存到书签。

| 模式 | 监听位置 | 从哪里连接目的地 |
| --- | --- | --- |
| L→R | 本机 | SSH 服务器 |
| R→L | SSH 服务器 | 本机 |
| -D SOCKS | 本机 | SSH 服务器按 SOCKS 请求连接 |
| -R SOCKS | SSH 服务器 | 本机按 SOCKS 请求连接 |

导入 OpenSSH 配置时，检查每条 `RemoteForward` 的目标。例如，`RemoteForward 9000 localhost:3000` 把服务器的 9000 端口转发到本机的 3000 端口（**R→L**）。省略目标的 `RemoteForward 9000` 则在服务器的 9000 端口启动 SOCKS 代理（**-R SOCKS**）。

IPv6 主机和端口分栏填写时，地址直接写 `::1`。启动失败时检查监听端口是否占用、从转发另一侧能否到达目标服务，以及服务器是否允许转发。

## 显示远程 X11 程序

先在工作站上启动 X 服务器，在 SSH 书签的**高级**中开启 **x11**，再连接允许 X11 转发的 SSH 服务。从远程 shell 启动已安装的图形程序。如果提示无法打开显示器，先确认本机的 X 服务器在建立 SSH 连接之前已经运行。

快速连接地址和深度链接都不能开启 X11 转发。如果是通过链接打开的会话，请核对主机，在已保存的书签中手动开启转发后重新连接。

## Wiki 参考

- [1.50.65 起的跳板顺序](https://github.com/electerm/electerm/wiki/Connection-Hopping-Behavior-Change-in-electerm-since-v1.50.65)
- [SSH 隧道模式与字段](https://github.com/electerm/electerm/wiki/How-to-use-ssh-tunnel)
- [支持的代理 URL 格式](https://github.com/electerm/electerm/wiki/proxy-format)
- [代理命令和 NetBird](https://github.com/electerm/electerm/wiki/SSH-Proxy-Command-and-NetBird-Support)
- [各操作系统的 X11 要求](https://github.com/electerm/electerm/wiki/Use-X11)

## 博客文章

- [Electerm 连接跳跃：不用背 ProxyJump 的跳板机用法](https://electerm.org/blogs/connection-hopping/cn/)
- [Electerm SSH 隧道：本地、远端、动态（SOCKS）与反向 SOCKS，不用背参数](https://electerm.org/blogs/ssh-tunnels/cn/)
- [Electerm 的 SSH 隧道支持 IPv6 吗——四种模式都支持，但别写 \[::1\]](https://electerm.org/blogs/ssh-tunnel-ipv6/cn/)
- [在会话中管理 SSH 隧道](https://electerm.org/blogs/manage-ssh-tunnels-during-a-session/cn/)
