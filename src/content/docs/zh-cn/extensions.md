---
title: "安装小组件并连接 MCP 客户端"
---

## 从注册表安装小组件

打开**设置 → 小组件 → 在线**。可同时使用关键词、分类和多个标签筛选，结果需符合所有已选标签。点击某个小组件上的分类或标签，会清除其他筛选条件，只按这一项筛选。

查看小组件的来源和版本。安装后，在已安装列表中选择它并打开配置。例如安装 **大肥鱼终端水印**，启用后在终端中调整外观，关闭小组件即可对比效果。[小组件注册表](https://widgets.electerm.org/)也提供项目仓库链接。

**小组件 → 导入**可从支持的仓库或本地包安装。小组件可能包含可执行代码，安装前先检查清单和源码。开发者可从[官方示例](https://github.com/electerm/electerm-widget-examples)入手，在 wiki 中查阅清单字段、配置表单和界面集成方式。

开发小组件时请注意，Electerm 会标记小组件所打开标签页的来源，并过滤启动脚本、X11 转发等选项。内置 SSH Server 小组件将 SFTP 访问范围限制在配置的根目录内。若客户端无法跟随指向目录外的链接，请先检查根目录设置。

## 选择终端主题小组件

在**小组件 → 在线**中按下列名称搜索，每次启用一个，用相同的终端输出比较效果。小组件会调整已打开的终端窗格，应用界面和已保存的主题保持不变。

| 目标 | 小组件 |
| --- | --- |
| 按指定时间切换浅色和深色配色 | 自动昼夜主题 |
| 随时间逐渐调整配色亮度 | 动态时间主题 |
| 突出文字和光标 | 高对比度主题 |
| 使用偏暖或柔和的配色 | 护眼模式 |
| 只更换 16 种 ANSI 颜色，保留背景和光标 | 终端 ANSI 色板增强 |

若要一起调整应用界面，请[预览在线主题](/zh-cn/appearance/)。

## 连接外部助手

打开内置 **MCP Server** 小组件。本机客户端可使用回环地址监听。设置 API 密钥，只启用客户端需要的功能，然后点击**运行**。将显示的端点填入客户端的 Streamable HTTP 配置，使用相同密钥进行 Bearer 验证。首次测试可请求列出标签页。连不上时检查小组件运行状态和 URL；验证失败时核对密钥。用完后停止小组件。

启用**自动运行**后，MCP Server 在启动时复用已保存的 API 密钥。更换密钥后，也要更新客户端的 Bearer 令牌。

需要在可见终端执行命令时，先用 `get_electerm_terminal_status` 核对目标标签页，再调用 `execute_electerm_command`，传入该页的 `tabId`，将 `mode` 设为 `pty`。命令语法取决于该标签页使用的 shell。例如查看当前目录时，在 POSIX shell 中使用 `pwd`，在 PowerShell 中使用 `Get-Location`。SSH 默认的 `exec` 模式使用独立通道。

## Wiki 参考

- [小组件安装与开发参考](https://github.com/electerm/electerm/wiki/User-widget-guide)
- [MCP 小组件配置与工具参考](https://github.com/electerm/electerm/wiki/MCP-Widget-Usage-Guide)

## 博客文章

- [对比五款终端主题小组件](https://electerm.org/blogs/terminal-theme-widgets/cn/)
- [用户自定义 widget —— 不改 electerm 一行代码，加自己的面板](https://electerm.org/blogs/user-widgets/cn/)
- [widgets.electerm.org —— 找到 widget，逐个文件校验，再装进 electerm](https://electerm.org/blogs/widgets-registry/cn/)
- [大肥鱼终端水印 —— widgets.electerm.org 新收录的 widget](https://electerm.org/blogs/fatfish-watermark/cn/)
- [Electerm MCP Server - 让 AI 助手直接操作你的终端、书签和 SFTP](https://electerm.org/blogs/mcp-server-guide/cn/)
