---
title: "用智能体模式执行任务"
description: 了解如何设置审批权限，让 AI 执行命令、修改设置和管理文件。
---

在 AI 面板中从 **Ask** 切换到 **Agent**，描述一个任务——例如"找出这台主机上 /var 被什么占满，给我看最大的目录"。智能体规划 shell 步骤、在终端执行、读取输出并继续，直到任务完成或需要你介入。单次运行最多 150 个工具步骤；停止按钮可随时取消。

开始前，先[连接一个模型](/zh-cn/ai-setup/)，其服务商需支持工具调用。如果聊天正常但智能体无法调用工具，核对接口格式和服务商的工具支持——同名模型在不同提供商上的表现可能不同。

## 批准智能体的操作

在模式开关旁选择**手动审批**（默认）或**自动审批**。只在信任任务和会话时使用自动审批。

| 操作 | 手动审批 | 自动审批 |
| --- | --- | --- |
| 列出书签、查看分类成员或读取终端状态 | 直接执行 | 直接执行 |
| 编辑书签、通过 SFTP 删除文件或读取敏感路径 | 先询问 | 可直接执行 |
| 使用 `delete_bookmarks` 删除匹配的书签 | 必须确认 | 必须确认 |

在 **Agent · 权限** 对话框中核对工具、参数和操作对象。智能体可以通过 ID 指定后台标签页。若终端命令未指定标签页 ID，Electerm 会在弹出对话框前选定当前活动标签页。此时再切换标签页不会改变操作对象。凭据字段会被遮盖。点击**确定**继续，或点击**取消**停止本次运行。

手动审批模式下，智能体可以直接列出设置、标签页、书签和 SFTP 目录，读取终端输出、状态和后台任务日志。终端在等待输入命令时，智能体还可以直接执行当前 shell 支持的部分只读命令，例如 Bash 或 Zsh 的 `pwd`、`df -h`，cmd.exe 的 `ver`，以及 PowerShell 的 `Get-Location`。

如需预先允许某条命令，可在对话框提供该选项时勾选 **在所有终端中始终允许这条命令（精确匹配）**，也可在 **设置 → AI → Agent → 命令白名单（每行一条）** 中添加。白名单最多保存 200 条单行命令，仅对完全匹配的命令生效。涉及敏感路径的命令仍可能需要确认。审批模式和白名单仅保存在本机，不参与同步。

## 批量编辑或删除书签

1. 先[导出书签备份](/zh-cn/bookmarks/)，再告诉智能体：“只列出‘测试环境’分类直属的 SSH 书签，显示名称和 SFTP 启用状态，暂时不要修改。”
2. 核对列表后，再说：“为这些书签启用 SFTP，其他字段保持不变。”智能体会逐个编辑书签。手动审批模式下，请逐项核对。修改跳板机等列表时会替换整个列表，包括条目中保存的凭据。
3. 要删除过期书签，请明确指定书签、分类或连接类型。分类筛选只包含**直属书签**。只指定类型时，可能匹配所有分类中的书签。智能体会同时应用各项筛选条件，删除前显示匹配数量和条目。有任何一项不符就取消。分类和子分类会保留。

## 接收智能体完成通知

在**设置 → AI → Agent** 中开启 **Agent 在后台完成任务时发送桌面通知**，允许桌面通知，并按需开启提示音。智能体工作时可切换到其他应用。Electerm 窗口失去焦点后，回复就绪时会发出通知，点击即可回到对应对话。对于已转到后台独立运行的 shell 命令，请让智能体按任务 ID 查询实际运行状态。

## 智能体能做什么

| 领域 | 工具 | 说明 |
| --- | --- | --- |
| 执行命令 | `send_terminal_command`、`get_terminal_output`、`get_terminal_status`、`cancel_terminal_command`、`set_terminal_keepalive`、`open_local_terminal` | 发送命令后最多等 30 秒待 shell 空闲，返回最后 100 行。取消即发送 Ctrl+C。keepalive 在空闲时发送换行。 |
| 后台任务 | `run_background_command`、`get_background_task_status`、`get_background_task_log`、`cancel_background_task` | 长任务以 nohup 方式后台运行，返回任务 ID，可查询状态、读日志或终止。 |
| 标签页与连接 | `list_tabs`、`get_active_tab`、`switch_tab`、`close_tab`、`list_bookmarks`、`open_bookmark`、`open_tab`、`add_bookmark`、`export_bookmarks` | 打开已保存书签，或不保存直接连接。导出会打开应用内导出面板由你确认；凭据永远不会返回给模型。 |
| 管理书签 | `list_bookmark_groups`、`get_bookmark_edit_schema`、`edit_bookmark`、`delete_bookmarks` | 核对分类成员和可编辑字段，按 ID 修改书签，或确认筛选后的删除范围。 |
| SFTP 文件 | `sftp_list`、`sftp_stat`、`sftp_read_file`、`sftp_upload`、`sftp_download`、`sftp_del`、`sftp_transfer_list`、`sftp_transfer_history` | 需要 SSH 或 FTP 标签页。删除文件或读取敏感路径前请确认审批模式。 |
| 设置 | `list_settings`、`update_setting` | 先查询可修改的设置，再逐项修改，按设置目录校验——主题、字体、终端行为、监控栏、快捷键、同步等。命令执行字段不在可修改范围内。 |
| 创建内容 | `add_theme`、`add_quick_command`、`add_bookmark` | 保存[主题、快速命令或书签](/zh-cn/ai-create/)供你检查。创建的快速命令绝不会自动运行。 |

书签支持所有连接类型：SSH、Telnet、串口、VNC、RDP、FTP、网页、本地终端和 SPICE。

## 安全使用建议

- 先让智能体做只读检查（"检查磁盘占用并汇报"），再让它动手修改。
- 确认前请核对对话框中显示的标签页和主机。如果目标有误，点击取消，重新发起请求并指定正确的会话。
- 不要把真实凭据写进提示词。对话框会打码凭据字段，但你输入聊天的任何内容都会发送给服务商。
- 创建的主题、快速命令、书签，先检查再应用或运行。

## Wiki 参考

- [AI 服务商与模型设置](https://github.com/electerm/electerm/wiki/AI-model-config-guide)
- [MCP 小组件使用指南](https://github.com/electerm/electerm/wiki/MCP-Widget-Usage-Guide) — 向外部助手开放类似能力

## 博客文章

- [Electerm AI 功能 — 命令辅助、智能书签、主题与 Agent 模式](https://electerm.org/blogs/ai-features-guide/cn/)
- [同一个模型名，未必是同一套权重：便宜中转为什么跑不动 electerm 的 agent](https://electerm.org/blogs/same-model-different-weights/cn/)
