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

### 检查本地显示服务

先启动本地 X 服务器，再建立 SSH 会话。macOS 安装 XQuartz 后，退出系统并重新登录，再启动 XQuartz。Windows 启动 VcXsrv 或 Xming，确认显示编号与本地服务一致。Linux 检查 Xorg 或 XWayland 是否运行。

若提示缺少认证 cookie，在本地 Unix 终端执行 `echo "$DISPLAY"` 和 `xauth list "$DISPLAY"`。请勿公开 cookie。确认应用能在 PATH 中找到 `xauth`（XQuartz 的安装目录为 `/opt/X11/bin`）。在图形会话内重启 Electerm 并重新连接。如果远端的 `DISPLAY` 仍然为空，请管理员检查 `X11Forwarding` 以及远端是否安装了 `xauth`。

## 代理地址格式

在全局代理设置或书签的代理栏输入完整 URL。端口请按实际服务填写。如果需要认证，请替换示例用户名和密码，并分别对其中的保留字符进行百分号编码。

| 代理 | 示例 |
| --- | --- |
| HTTP | `http://proxy.example.com:3128` |
| HTTPS | `https://proxy.example.com:3129` |
| SOCKS5 | `socks://127.0.0.1:1080` 或 `socks5://user:password@proxy.example.com:1080` |
| SOCKS5h | `socks5h://proxy.example.com:1080` |
| SOCKS4 或 SOCKS4a | `socks4://proxy.example.com:1080` 或 `socks4a://proxy.example.com:1080` |

IPv6 地址要加方括号，例如 `socks5://[::1]:1080`。**代理命令**用于运行本地程序，该字段需要填写命令行。

## Wiki 参考

- [1.50.65 起的跳板顺序](https://github.com/electerm/electerm/wiki/Connection-Hopping-Behavior-Change-in-electerm-since-v1.50.65)
- [SSH 隧道模式与字段](https://github.com/electerm/electerm/wiki/How-to-use-ssh-tunnel)
- [代理命令和 NetBird](https://github.com/electerm/electerm/wiki/SSH-Proxy-Command-and-NetBird-Support)

## 博客文章

- [Electerm 连接跳跃：不用背 ProxyJump 的跳板机用法](https://electerm.org/blogs/connection-hopping/cn/)
- [Electerm SSH 隧道：本地、远端、动态（SOCKS）与反向 SOCKS，不用背参数](https://electerm.org/blogs/ssh-tunnels/cn/)
- [Electerm 的 SSH 隧道支持 IPv6 吗——四种模式都支持，但别写 \[::1\]](https://electerm.org/blogs/ssh-tunnel-ipv6/cn/)
- [在会话中管理 SSH 隧道](https://electerm.org/blogs/manage-ssh-tunnels-during-a-session/cn/)
