---
title: "Install widgets and connect an MCP client"
---

## Install a widget from the registry

Open **Settings → Widgets → Online**. Combine a search term with a category and one or more tags. Results must match every selected tag. Click a category or tag on a widget to clear the other filters and see everything with that label.

Review the widget’s source and version. Install it, select it in the installed list and open its configuration. For example, install the **Fatfish Terminal Watermark**, enable it and adjust its appearance in a terminal. Disable the widget to compare the result. The [registry](https://widgets.electerm.org/) also lists project repositories.

Use **Widgets → Import** to install a widget from a supported repository or local package. Inspect the manifest and source first: a widget may include executable code. Widget authors can start with the [official examples](https://github.com/electerm/electerm-widget-examples) and use the wiki for manifest fields, configuration forms and UI integration.

For widget authors, Electerm marks tabs opened by a widget with its origin and filters options such as startup scripts and X11 forwarding. The built-in SSH Server widget restricts SFTP access to its configured root. Check that directory if a client cannot follow a link outside it.

## Choose a terminal theme widget

Search **Widgets → Online** for one of these names. Enable one at a time and compare the same terminal output. The widgets affect open terminal panes while keeping the interface and saved themes unchanged.

| Goal | Widget |
| --- | --- |
| Switch light and dark palettes at set hours | Auto Day/Night Theme |
| Adjust brightness gradually through the day | Dynamic Time Theme |
| Make text and the cursor stand out | High Contrast Theme |
| Try a warmer or softer palette | Eye Care Mode |
| Change the 16 ANSI colors while keeping the background and cursor | Terminal ANSI Palette Enhancer |

To change the interface as well, [preview an online theme](/appearance/).

## Connect an external assistant

Open the built-in **MCP Server** widget. Keep the listener on loopback for a client on the same computer. Set an API key, enable only the capabilities the client needs, then select **Run**. Copy the displayed endpoint into the client’s Streamable HTTP configuration and supply the same key using bearer authentication. For a first test, request the list of tabs. A connection error calls for checking the widget’s running state and URL; an authentication error calls for checking the key. Stop the widget when finished.

If you enable **Autorun**, the MCP Server reuses its saved API key at startup. After changing that key, update the client’s bearer token too.

For a command that needs the visible terminal, check the target tab with `get_electerm_terminal_status`, then use `execute_electerm_command` with its `tabId` and `mode` set to `pty`. Use the syntax of that tab’s shell. For example, check the current folder with `pwd` in a POSIX shell or `Get-Location` in PowerShell. The default SSH `exec` mode uses a separate channel.

## Wiki reference

- [Widget installation and authoring reference](https://github.com/electerm/electerm/wiki/User-widget-guide)
- [MCP widget configuration and tool reference](https://github.com/electerm/electerm/wiki/MCP-Widget-Usage-Guide)

## Blog walkthroughs

- [Compare five terminal theme widgets](https://electerm.org/blogs/terminal-theme-widgets/)
- [User Widgets - Write Your Own Panel Without Forking electerm](https://electerm.org/blogs/user-widgets/)
- [widgets.electerm.org - Find a Widget, Verify Every File, Install It in electerm](https://electerm.org/blogs/widgets-registry/)
- [Fatfish Terminal Watermark - A New Widget on widgets.electerm.org](https://electerm.org/blogs/fatfish-watermark/)
- [Electerm MCP Server - Let AI Assistants Drive Your Terminals, Bookmarks and SFTP](https://electerm.org/blogs/mcp-server-guide/)
