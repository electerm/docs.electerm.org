---
title: "用智能体模式执行任务"
description: 让 AI 执行命令、修改设置、管理文件，并配有批准控制。
---

在 AI 面板中从 **Ask** 切换到 **Agent**，描述一个任务——例如"找出这台主机上 /var 被什么占满，给我看最大的目录"。智能体规划 shell 步骤、在终端执行、读取输出并继续，直到任务完成或需要你介入。单次运行最多 150 个工具步骤；停止按钮可随时取消。

开始前，先[连接一个模型](/zh-cn/ai-setup/)，其服务商需支持工具调用。如果聊天正常但智能体无法调用工具，核对接口格式和服务商的工具支持——同名模型在不同提供商上的表现可能不同。

## 批准智能体的操作

模式切换旁的批准模式选择器有两档：

- **Manual approval（手动批准，默认）**：每个执行类工具调用都会弹出 **Agent · permission** 对话框，显示工具名、目标标签页和主机、完整命令，以及其他参数（凭据已打码）。选 **ok** 执行，选 **cancel** 终止整个运行。对话框打开时目标标签页即已固定，决定期间不会被切换。
- **Auto approval（自动批准）**：执行类工具不再弹窗。只在你信任该任务的会话上使用。

手动模式下有两种预先放行方式：

- 对不涉及敏感路径的单行命令，对话框提供 **Always allow this exact command in all terminals**（在所有终端始终允许这条命令）。
- AI 设置中的 **Allowed commands (one per line)**（允许的命令，每行一条）最多保存 200 条精确匹配的命令字符串，执行时不再询问。

只读操作从不询问：列出设置/标签页/书签、读取终端输出和状态、浏览 SFTP、读取后台任务日志都会自动放行。按 shell 类型识别的只读命令分类器还会放行 `pwd`、`whoami`、`uname -a`、`df -h`、`ps aux` 以及对非敏感文件的安全 `cat`/`head`/`tail` 等命令，覆盖 POSIX shell、cmd.exe 和 PowerShell。

批准模式和允许列表仅保存在本机，不参与同步。

## 智能体能做什么

| 领域 | 工具 | 说明 |
| --- | --- | --- |
| 执行命令 | `send_terminal_command`、`get_terminal_output`、`get_terminal_status`、`cancel_terminal_command`、`set_terminal_keepalive`、`open_local_terminal` | 发送命令后最多等 30 秒待 shell 空闲，返回最后 100 行。取消即发送 Ctrl+C。keepalive 在空闲时发送换行。 |
| 后台任务 | `run_background_command`、`get_background_task_status`、`get_background_task_log`、`cancel_background_task` | 长任务以 nohup 方式后台运行，返回任务 ID，可查询状态、读日志或终止。 |
| 标签页与连接 | `list_tabs`、`get_active_tab`、`switch_tab`、`close_tab`、`list_bookmarks`、`open_bookmark`、`open_tab`、`add_bookmark`、`export_bookmarks` | 打开已保存书签，或不保存直接连接。导出会打开应用内导出面板由你确认；凭据永远不会返回给模型。 |
| SFTP 文件 | `sftp_list`、`sftp_stat`、`sftp_read_file`、`sftp_upload`、`sftp_download`、`sftp_del`、`sftp_transfer_list`、`sftp_transfer_history` | 需要 SSH 或 FTP 标签页。读取敏感路径需要批准；删除始终需要批准。 |
| 设置 | `list_settings`、`update_setting` | 先查询可修改的设置，再逐项修改，按设置目录校验——主题、字体、终端行为、监控栏、快捷键、同步等。 |
| 创建内容 | `add_theme`、`add_quick_command`、`add_bookmark` | 保存[主题、快速命令或书签](/zh-cn/ai-create/)供你检查。创建的快速命令绝不会自动运行。 |

书签支持所有连接类型：SSH、Telnet、串口、VNC、RDP、FTP、网页、本地终端和 SPICE。

## 安全使用建议

- 先让智能体做只读侦察（"检查磁盘占用并汇报"），再让它动手修改。
- 每次批准时核对目标标签页和主机；智能体作用于该步骤提出时的活动会话。
- 不要把真实凭据写进提示词。对话框会打码凭据字段，但你输入聊天的任何内容都会发送给服务商。
- 创建的主题、快速命令、书签，先检查再应用或运行。

## Wiki 参考

- [AI 服务商与模型设置](https://github.com/electerm/electerm/wiki/AI-model-config-guide)
- [MCP 小组件使用指南](https://github.com/electerm/electerm/wiki/MCP-Widget-Usage-Guide) — 向外部助手开放类似能力

## 博客文章

- [Electerm AI 功能 — 命令辅助、智能书签、主题与 Agent 模式](https://electerm.org/blogs/ai-features-guide/cn/)
- [同一个模型名，未必是同一套权重：便宜中转为什么跑不动 electerm 的 agent](https://electerm.org/blogs/same-model-different-weights/cn/)