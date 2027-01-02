---
title: "选择桌面版、移动版或网页版"
---

选择版本时，先看连接要从哪里发起，以及文件存在哪台机器上。

| 版本 | 连接从哪里发起 | 适合先尝试的操作 |
| --- | --- | --- |
| Windows、macOS、Linux 桌面版 | 当前电脑 | 打开本地 shell、通过本机 VPN 登录，或连接 USB 串口。 |
| Android、HarmonyOS、iOS | 移动设备上的应用 | 打开常用服务器，用触屏快捷栏输入组合键，在会话的更多菜单里找工具。 |
| Electerm 在线版 | 托管服务器 | 登录 [Electerm 在线版](https://cloud.electerm.org/)，添加能从服务端访问的主机，或导入书签。 |
| 自托管 electerm-web | 运行后端的机器 | 把后端部署在能访问目标主机的位置，从浏览器登录。 |

要用 [Electerm Remote](/zh-cn/electerm-remote/) 共享屏幕或控制另一台电脑，两台电脑都需要安装桌面版。使用自建的 Remote 服务器时也一样。

## 在浏览器使用 Electerm

托管版使用 GitHub 登录。可从桌面版导出数据，再导入在线版。仅在笔记本内网能解析的主机名，托管服务器可能无法访问。

自托管时，按 [Docker 部署说明](https://github.com/electerm/electerm-web-docker)或 [electerm-web 文档](https://github.com/electerm/electerm-web)配置身份验证和持久化存储，再打开网页，用一个书签验证连通性。网页中使用的本地路径和串口设备位于后端机器。移动端的商店入口见[官方下载页](https://electerm.org/#downloads)。

## 博客文章

- [Electerm Online：把终端装进浏览器标签页](https://electerm.org/blogs/electerm-online/cn/)
- [electerm-web：用 Docker 把 electerm 装进自家服务器，用浏览器打开](https://electerm.org/blogs/electerm-web/cn/)
