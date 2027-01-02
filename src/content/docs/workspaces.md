---
title: "Move tabs and save workspaces"
---

## Save a workspace for a project

1. Open **Layout** at the left of the tab bar. Choose an arrangement and drag the dividers to resize the panes.
2. Open saved bookmarks in the panes where you want them. A workspace stores references to bookmarks. Save a bookmark first for a temporary connection you want to reopen.
3. Return to **Layout → Workspaces → Save**, choose **Save as new** and name it. Use **Overwrite** later to update that arrangement.
4. Finish any running work before loading another workspace: loading closes the current tabs and opens new sessions from the saved references. Shell processes and scrollback are outside the saved layout.

In startup settings, select a workspace to open at launch, or choose individual bookmarks. A selected workspace takes priority, followed by selected bookmarks, then the default-tab preference. Starting Electerm at OS login is a separate setting in your operating system’s login or startup applications.

## Move a tab between windows

On desktop, drag a tab out of the window and release it over the desktop to open a new window. To move it back, drop it on the other window’s tab bar. A running terminal keeps its shell and scrollback.

- If the tab stays put, wait for transfers to finish, save and close any open file editors and resume a paused terminal view.
- Disconnect an [Electerm Remote](/electerm-remote/) viewer before moving its tab. Ask the host for a fresh invitation if you used a one-time link.
- An active RDP, VNC or SPICE session may prompt you to reconnect. A web tab reopens its original URL, so save your work first.

To get a warning before closing a live session or interrupting a transfer, open **Settings → General → Startup** and enable **Confirm before closing a connected tab**. This also applies when loading another workspace. It is off by default.

## Switch tabs or open another shell

By default, **Ctrl+Tab** follows tab order. To jump back to the last tab you used, open **Settings → General**, search for `Ctrl+Tab` and set **Tab switching order** to **Most recently used**.

Hold **Ctrl** and tap **Tab** to step through recent tabs in the current pane. **Ctrl+Shift+Tab** goes in reverse. Release **Ctrl** to choose a tab. Only that tab moves to the front of the history, so a quick **Ctrl+Tab** switches back and forth between two tabs. Choose **Sequential** to restore the default.

- Press **Alt+1** through **Alt+9** to select the first nine tabs in order across panes. Use **Settings → Shortcuts → Tab number (1–9)** to change or disable the numbered shortcut.
- Right-click a connected SSH tab and choose **New Tab on Same Connection** when offered. You get a separate shell on the authenticated connection without repeating MFA. **Duplicate** starts a separate connection.
- Under **Settings → General → Double-click tab action**, choose **Duplicate** (default), **Close** or **Turn off**. This preference is independent of double-clicking bookmarks in the sidebar.

To keep a shell and its files together in a single tab, use the [SSH and SFTP split controls](/files/#arrange-the-terminal-and-sftp-panes).

## Watch a host while you work

Enable the [monitor bar and info panel](/monitor/) to see CPU, memory, disk and network activity for an SSH session without typing `top`. To track a value specific to one server, add a watcher command in the bookmark; watchers appear in the same bar and panel.

The right panel also hosts AI, history and quick commands. Dock the history or quick-command panel using its move control, then pin the right panel if you want it beside the terminal.

Watch the [workspace demonstration](https://electerm.org/videos/electerm-workspace/) for the layout and save controls.

## Wiki reference

- [Workspace save and load behavior](https://github.com/electerm/electerm/wiki/Workspace-Feature)
- [Start Electerm at OS login](https://github.com/electerm/electerm/wiki/Autorun-electerm-when-login-to-os)

## Blog walkthroughs

- [Workspaces in Electerm: Save a Layout and Its Sessions, Restore Them in One Click](https://electerm.org/blogs/workspace-feature/)
- [What Opens When Electerm Starts: Default Tab, Bookmarks, or a Whole Workspace](https://electerm.org/blogs/startup-behavior/)
- [Command History and Quick Commands Can Now Dock in the Right Panel](https://electerm.org/blogs/cmd-history-quick-commands-right-panel/)
