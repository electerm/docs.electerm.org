---
title: "安装小组件并连接 MCP 客户端"
---

## 从注册表安装小组件

打开**设置 → 小组件 → 在线**，找到小组件并查看来源和版本。安装后，在已安装列表中选择它并打开配置。例如安装 **Fatfish 水印**，启用后在终端中调整外观，关闭小组件即可对比效果。[小组件注册表](https://widgets.electerm.org/)也提供项目仓库链接。

**小组件 → 导入**可从支持的仓库或本地包安装。小组件可能包含可执行代码，安装前先检查清单和源码。开发者可从[官方示例](https://github.com/electerm/electerm-widget-examples)入手，在 wiki 中查阅清单字段、配置表单和界面集成方式。

## 连接外部助手

打开内置 **MCP Server** 小组件。本机客户端可使用回环地址监听。设置 API 密钥，只启用客户端需要的功能，然后点击**运行**。将显示的端点填入客户端的 Streamable HTTP 配置，使用相同密钥进行 Bearer 验证。首次测试可请求列出标签页。连不上时检查小组件运行状态和 URL；验证失败时核对密钥。用完后停止小组件。

## Wiki 参考

- [小组件安装与开发参考](https://github.com/electerm/electerm/wiki/User-widget-guide)
- [MCP 小组件配置与工具参考](https://github.com/electerm/electerm/wiki/MCP-Widget-Usage-Guide)

## 博客文章

- [用户自定义 widget —— 不改 electerm 一行代码，加自己的面板](https://electerm.org/blogs/user-widgets/cn/)
- [widgets.electerm.org —— 找到 widget，逐个文件校验，再装进 electerm](https://electerm.org/blogs/widgets-registry/cn/)
- [大肥鱼终端水印 —— widgets.electerm.org 新收录的 widget](https://electerm.org/blogs/fatfish-watermark/cn/)
- [Electerm MCP Server - 让 AI 助手直接操作你的终端、书签和 SFTP](https://electerm.org/blogs/mcp-server-guide/cn/)
