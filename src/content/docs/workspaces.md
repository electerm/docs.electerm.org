---
title: "Arrange sessions and monitor a host"
---

## Save a workspace for a project

1. Open the **Layout** dropdown in the tab bar and choose the pane arrangement.
2. Open saved bookmarks in the panes where you want them. A workspace stores references to bookmarks. Save a bookmark first for a temporary connection you want to reopen.
3. Return to **Layout → Workspaces → Save**, choose **Save as new** and name it. Use **Overwrite** later to update that arrangement.
4. Finish any running work before loading another workspace: loading closes the current tabs and opens new sessions from the saved references. Shell processes and scrollback are outside the saved layout.

In startup settings, select a workspace to open at launch, or choose individual bookmarks. A selected workspace takes priority, followed by selected bookmarks, then the default-tab preference. Starting Electerm at OS login is a separate setting in your operating system’s login or startup applications.

## Inspect a slow SSH session

Enable **Settings → Terminal → Monitor bar**, then open an SSH tab. Check CPU, memory, disk and network activity. Hover over a metric for detail or click to pin it. Open the **Info** panel to see fuller tables; the compact bar hides while the panel is open. Measurements come from periodic commands on that host. The local-session info panel reports on the local machine.

The right panel also hosts AI, history and quick commands. Dock the history or quick-command panel using its move control, then pin the right panel if you want it beside the terminal.

## Track a value specific to one server

In an SSH bookmark’s **Watchers** tab, add a name, a short read-only command and a refresh interval. For example, `df -h /srv` reports space used by the filesystem containing `/srv` on a Linux server where that path exists. Save and reconnect, then inspect the watcher in the monitor bar or info panel. Electerm handles polling, so enter a command that returns once. Disable the watcher when you no longer need the samples.

Watch the [workspace demonstration](https://electerm.org/videos/electerm-workspace/) for the layout and save controls.

## Wiki reference

- [Workspace save and load behavior](https://github.com/electerm/electerm/wiki/Workspace-Feature)
- [Start Electerm at OS login](https://github.com/electerm/electerm/wiki/Autorun-electerm-when-login-to-os)

## Blog walkthroughs

- [Workspaces in Electerm: Save a Layout and Its Sessions, Restore Them in One Click](https://electerm.org/blogs/workspace-feature/)
- [What Opens When Electerm Starts: Default Tab, Bookmarks, or a Whole Workspace](https://electerm.org/blogs/startup-behavior/)
- [Monitor Bar and Info Panel: Watch a Server Without Typing top](https://electerm.org/blogs/monitor-bar-and-info-panel/)
- [Command History and Quick Commands Can Now Dock in the Right Panel](https://electerm.org/blogs/cmd-history-quick-commands-right-panel/)
