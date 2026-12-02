---
title: "从命令行或链接启动连接"
---

打开已安装的桌面版，在**设置 → 通用 → 安装 electerm 命令到 PATH** 点击安装。重新打开系统终端并运行 `electerm --help`。移动应用后如果显示已过期，重新安装启动命令。显示受阻时，先检查已经占用目标位置的文件或命令。

## 从命令行打开 SSH 会话

在系统 shell 运行 `electerm alex@server.example.com:2222`，将用户名、主机、端口换成实际值。Electerm 会打开对应会话。用 `electerm --help` 查看当前版本支持的选项。需要重复使用多项验证或显示设置时，可将连接存为书签。

## 从其他应用打开 Electerm

在**深度链接**设置中使用注册按钮，将 Electerm 注册为支持协议的系统处理程序。使用 `ssh://alex@server.example.com:2222` 这样的地址测试，确认浏览器或系统的打开应用提示，再核对新建的标签页。若打开其他客户端，请检查系统中该协议的默认处理程序。也可以直接把地址输入 Electerm 的快速连接。分享链接时不要附带凭据。

## Wiki 参考

- [命令行参数](https://github.com/electerm/electerm/wiki/Command-line-usage)
- [支持的链接协议与参数](https://github.com/electerm/electerm/wiki/Deep-link-support)
- [安装或移除命令行启动器](https://github.com/electerm/electerm/wiki/Install-electerm-command)

## 博客文章

- [让 electerm 在终端里直接运行——新增的 electerm 命令，装进 PATH](https://electerm.org/blogs/electerm-command-in-path/cn/)
