---
title: "Read output and control terminal input"
---

Open a local-terminal bookmark to reuse your shell, starting directory and display settings. Use the terminal search control to find text already in the scrollback. Select a Unix timestamp in output to see the formatted time. To make recurring text stand out, add a keyword highlight rule in Terminal settings; a regular expression such as `WARN|ERROR` matches either word.

## Tune the session you are in

| Symptom or goal | What to change |
| --- | --- |
| Long lines are hard to compare | Toggle wrapping in the session menu. |
| Suggestions cover the command line | Turn **Show command suggestions** on or off in the session menu. |
| tmux takes the pointer while you want to select text | Enable **Mouse events require Alt**. Select normally for local copying; hold Alt (Option on Mac) when the terminal application should receive mouse events. |
| Backspace prints a character | Try Shift+Backspace to test the other byte. Under **⋮ → Terminal backspace sequence**, choose DEL or BS for this device. |
| A device needs a particular line ending | Choose LF, CR or CRLF under **⋮ → Shift+Enter**. Also check the bookmark’s Telnet or serial TX line ending. |
| Text is garbled on one server | Match the bookmark’s **Encoding** setting to the remote character set, such as GBK. Clear **ENV:LANG** in the SSH bookmark to inherit the remote locale, or specify a matching locale installed on the server. Reconnect to test. |

Set shared preferences under **Settings → Terminal**. Use **Shortcuts** to inspect or change key bindings. The touch shortcut bar makes keys such as Esc, Ctrl and Tab available on small screens.

## Review a large paste

By default, pasting more than 500 characters opens a confirmation dialog. Edit the text directly in the **Paste** box to remove unwanted commands or trailing line breaks. Choose **OK** to paste the edited text into the terminal or **Cancel** to send nothing. To restore the dialog, turn off **Disable confirm for large clipboard content** in **Settings → Terminal**.

## Keep output and recognize busy tabs

Open **Settings → Terminal → Sessions**. These settings control different kinds of activity.

| Goal | Setting |
| --- | --- |
| Scroll back after a screen clear | Enable **Preserve scrollback on screen clear**. The visible lines move into the scrollback buffer when the application clears the display. Use a log for output you need to keep beyond the buffer or session. |
| Show a program’s title | Enable **Use terminal controlled title** to display the title sent by the shell or application via OSC 0/2 beside the tab name. Untitled local terminals show it by default. **Hide IP** suppresses program titles. |
| Notice output in a hidden tab | Set **Unseen output in tabs** to **Temporary** (four seconds after the last output), **Until viewed** or **Off**. A tab currently displayed in another pane counts as viewed. |
| Notice a terminal bell (BEL) | Choose **Off**, **Tab icon only** or **Tab icon + desktop notification** under **Terminal bell**. The icon marks a hidden tab until you view it. The desktop option also alerts you when Electerm is out of focus, if your system allows notifications. |

**Terminal bell** also handles OSC 9 and OSC 777 notifications. Desktop alerts include the program’s message unless **Hide IP** is on. Click the notification to return to the tab.

Try **Until viewed** for a long build. A bell in a visible pane produces no alert while Electerm has focus. To test the icon, switch to another tab before the bell rings. Use [Ctrl+Tab or a numbered shortcut](/workspaces/#switch-tabs-or-open-another-shell) to return to the session.

## View images and keep a session connected

Enable **support terminal image** on an SSH or local bookmark, save and reconnect, then run an image-capable tool such as `imgcat`. SIXEL and iTerm inline images are supported; Kitty graphics support is partial.

To give a remote program an image file, [press Alt+V in an SSH terminal](/files/#paste-a-screenshot-into-an-ssh-terminal). This uploads the clipboard image over SFTP and inserts its remote path.

For an SSH transport that drops when idle, configure the SSH keepalive interval. The heartbeat in a session toolbar is a different control: it can send a newline on an idle terminal. Use it at a shell prompt where that input is appropriate; switch it off before leaving a program waiting for an answer.

## Keep a session log

Right-click in the terminal and choose **Save terminal log to file** to include the current buffer and subsequent output. To capture just the next part of a session, choose **Record**, select a log file, reproduce the behavior and choose **Stop recording**. Inspect the saved text before sharing it. The terminal’s info panel includes the log location and timestamp setting.

## Wiki reference

- [Backspace sequences](https://github.com/electerm/electerm/wiki/Terminal-Backspace-sequence)
- [Shift+Enter and line endings](https://github.com/electerm/electerm/wiki/Terminal-Shift-Enter-sequence)
- [Show command suggestions](https://github.com/electerm/electerm/wiki/Terminal-command-suggestions)
- [Terminal line wrapping](https://github.com/electerm/electerm/wiki/Disable-terminal-wrapping)
- [Mouse selection in terminal applications](https://github.com/electerm/electerm/wiki/Mouse-events-require-alt)
- [Connect to a server using a legacy character encoding](https://github.com/electerm/electerm/wiki/Connecting-to-Servers-with-Special-Character-Encoding)
- [Terminal image protocols](https://github.com/electerm/electerm/wiki/Terminal-image-support)
- [Keyword highlighting patterns](https://github.com/electerm/electerm/wiki/Terminal-keywords-highlight-regular-expression-exmaples)
- [SSH keepalive controls](https://github.com/electerm/electerm/wiki/Keep-SSH-Session-Alive)

## Blog walkthroughs

- [Read Any Unix Timestamp at a Glance in Electerm](https://electerm.org/blogs/timestamp-tooltip/)
- [Keep tmux Scrolling and Get Your Selection Back: mouse event requires alt key](https://electerm.org/blogs/mouse-events-require-alt/)
- [Show Images Right Inside the Electerm Terminal](https://electerm.org/blogs/terminal-image-support/)
- [Connecting to Servers with Special Character Encoding in Electerm (GBK, Big5, Shift_JIS and More)](https://electerm.org/blogs/special-character-encoding/)
- [Session Keepalive in Electerm: The Heartbeat Icon That Actually Keeps You Logged In](https://electerm.org/blogs/session-keepalive/)
