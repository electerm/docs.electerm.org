---
title: "从命令行或链接启动连接"
---

打开已安装的桌面版，在**设置 → 通用 → 高级 → 命令 · electerm (PATH)** 点击安装。重新打开系统终端并运行 `electerm --help`。移动应用后如果显示已过期，重新安装启动命令。显示受阻时，先检查已经占用目标位置的文件或命令。

## 从命令行打开 SSH 会话

在系统 shell 运行 `electerm alex@server.example.com:2222`，将用户名、主机、端口换成实际值。Electerm 会打开对应会话。用 `electerm --help` 查看当前版本支持的选项。需要重复使用多项验证或显示设置时，可将连接存为书签。

## 命令行参数

安装启动命令后，在系统终端中运行以下示例。JSON 使用 POSIX shell 的引号写法。请替换示例主机和路径。

```sh
electerm --new-window alex@server.example.com:2222
electerm server.example.com -l alex -P 2222 -i ~/.ssh/id_ed25519 -t "Build host"
electerm -tp telnet -opts '{"host":"192.0.2.10","port":23}'
electerm -tp serial -opts '{"port":"COM3","baudRate":115200}'
electerm -bo ./workflow.json
```

| 参数 | 用途 |
| --- | --- |
| `-l`、`-P`、`-i` | SSH 用户、端口和私钥文件 |
| `-t`、`--new-window` | 设置标签标题或另开窗口 |
| `-so`、`--sftp-only` | 只打开文件面板 |
| `-se`、`--set-env` | 传入带引号的环境变量列表，例如 `"LANG=C MODE=test"` |
| `-tp`、`-opts` | 指定连接类型并传入 JSON 选项 |
| `-bo`、`--batch-op` | 运行 JSON 文件中的[批量操作](/zh-cn/automation/#重复执行一组批量操作) |
| `--mcp`、`--mcp-config-file` | 启动 MCP 组件，可指定私有配置文件 |

要打开 SPICE 控制台，直接传入 `.vv` 文件路径。建议使用 SSH 代理或交互式提示，避免在命令历史中留下密码和私钥口令。

## 从 Windows 资源管理器打开文件夹

1. 在 Windows 桌面版中，打开**设置 → 通用 → 高级**。也可以搜索 `Windows Explorer` 找到 Electerm 右键菜单选项，点击**安装**。
2. 在资源管理器中右键点击文件夹，或右键点击文件夹内的空白处，选择 **Open in Electerm**。新建的本地终端会从该目录启动。
3. 要移除这项右键菜单命令，回到同一设置点击**卸载**。

## 从其他应用打开 Electerm

桌面安装版支持注册 `ssh`、`telnet`、`vnc`、`rdp`、`spice`、`serial`、`ftp` 和 `electerm`。如果其他应用已经接管了某个协议，可以用 `electerm://` 加 `type` 参数指定由 Electerm 打开。标签标题中的空格需编码为 `%20`。串口链接可指定设备名和波特率。

```text
ssh://alex@server.example.com:2222?title=Build%20host
electerm://pc.example.com:3389?type=rdp
telnet://192.0.2.10:23
serial://COM3?baudRate=115200
```

在**深度链接**设置中使用注册按钮，将 Electerm 注册为支持协议的系统处理程序。使用 `ssh://alex@server.example.com:2222` 这样的地址测试，确认浏览器或系统的打开应用提示，再核对新建的标签页。若打开其他客户端，请检查系统中该协议的默认处理程序。也可以直接把地址输入 Electerm 的快速连接。分享链接时不要附带凭据。

SSH 深度链接不能启用代理转发、X11 转发或入站隧道（**R→L** 或 **-R SOCKS**）。核对目标主机后，在可信书签中配置所需的[转发方式](/zh-cn/ssh-network/)。

## Wiki 参考

- [安装或移除命令行启动器](https://github.com/electerm/electerm/wiki/Install-electerm-command)

## 博客文章

- [让 electerm 在终端里直接运行——新增的 electerm 命令，装进 PATH](https://electerm.org/blogs/electerm-command-in-path/cn/)
