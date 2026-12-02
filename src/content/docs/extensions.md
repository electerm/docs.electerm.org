---
title: "Install widgets and connect an MCP client"
---

## Install a widget from the registry

Open **Settings → Widgets → Online**, find the widget and review its source and version. Install it, select it in the installed list and open its configuration. For example, install the **Fatfish watermark**, enable it and adjust its appearance in a terminal. Disable the widget to compare the result. The [registry](https://widgets.electerm.org/) also lists project repositories.

Use **Widgets → Import** to install a widget from a supported repository or local package. Inspect the manifest and source first: a widget may include executable code. Widget authors can start with the [official examples](https://github.com/electerm/electerm-widget-examples) and use the wiki for manifest fields, configuration forms and UI integration.

## Connect an external assistant

Open the built-in **MCP Server** widget. Keep the listener on loopback for a client on the same computer. Set an API key, enable only the capabilities the client needs, then select **Run**. Copy the displayed endpoint into the client’s Streamable HTTP configuration and supply the same key using bearer authentication. For a first test, request the list of tabs. A connection error calls for checking the widget’s running state and URL; an authentication error calls for checking the key. Stop the widget when finished.

## Wiki reference

- [Widget installation and authoring reference](https://github.com/electerm/electerm/wiki/User-widget-guide)
- [MCP widget configuration and tool reference](https://github.com/electerm/electerm/wiki/MCP-Widget-Usage-Guide)

## Blog walkthroughs

- [User Widgets - Write Your Own Panel Without Forking electerm](https://electerm.org/blogs/user-widgets/)
- [widgets.electerm.org - Find a Widget, Verify Every File, Install It in electerm](https://electerm.org/blogs/widgets-registry/)
- [Fatfish Terminal Watermark - A New Widget on widgets.electerm.org](https://electerm.org/blogs/fatfish-watermark/)
- [Electerm MCP Server - Let AI Assistants Drive Your Terminals, Bookmarks and SFTP](https://electerm.org/blogs/mcp-server-guide/)
