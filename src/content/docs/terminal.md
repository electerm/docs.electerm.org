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

## Disable wrapping

Open **⋮ → Disable wrap** in the session toolbar. The change applies to new output. With wrapping off, text that reaches the right edge can overwrite the last character in the row. An explicit newline still starts a new row. To read the rest of a wide table, widen the pane or clear **Disable wrap** and print the table again.

## Command suggestions

Turn on **⋮ → Show command suggestions** and start typing. Matches come from command history, batch input and quick commands. Click a match to fill the command line, review it, then press Enter to run it. Esc closes the list. If the list covers a device prompt, turn it off in that tab. The reset arrow restores the **Settings → Terminal** preference.

## Highlight keywords with regular expressions

In **Settings → Terminal**, add a keyword highlight rule and choose a color. Enter the pattern without surrounding slashes. Check that keyword highlighting is enabled in this session.

| Pattern | Matches |
| --- | --- |
| `WARN\|ERROR\|FAIL` | Any of these three words, even inside a longer string |
| `\b(?:[0-9]{1,3}\.){3}[0-9]{1,3}\b` | IPv4-shaped text such as 192.0.2.15, without validating the range of each number |

Print `echo WARN 192.0.2.15` in the shell to check both rules.

## Backspace sequence

Under **⋮ → Terminal backspace sequence**, choose **DEL** (`0x7F`, also written `^?`) or **BS** (`0x08`, `^H`). If Ctrl+H erases a character on this device, try BS. Shift+Backspace sends the other byte for a single keypress. Reset the selection to follow the global setting again.

## Shift and Enter

Under **⋮ → Shift+Enter**, choose LF (`0x0A`), CR (`0x0D`) or CRLF (`0x0D 0x0A`). If a device still receives a different sequence, inspect **TX line ending** in the serial or Telnet bookmark. CR passes the selection through. LF or CRLF can convert outgoing line endings.

## Wiki reference

- [Mouse selection in terminal applications](https://github.com/electerm/electerm/wiki/Mouse-events-require-alt)
- [Connect to a server using a legacy character encoding](https://github.com/electerm/electerm/wiki/Connecting-to-Servers-with-Special-Character-Encoding)
- [Terminal image protocols](https://github.com/electerm/electerm/wiki/Terminal-image-support)
- [SSH keepalive controls](https://github.com/electerm/electerm/wiki/Keep-SSH-Session-Alive)

## Blog walkthroughs

- [Read Any Unix Timestamp at a Glance in Electerm](https://electerm.org/blogs/timestamp-tooltip/)
- [Keep tmux Scrolling and Get Your Selection Back: mouse event requires alt key](https://electerm.org/blogs/mouse-events-require-alt/)
- [Show Images Right Inside the Electerm Terminal](https://electerm.org/blogs/terminal-image-support/)
- [Connecting to Servers with Special Character Encoding in Electerm (GBK, Big5, Shift_JIS and More)](https://electerm.org/blogs/special-character-encoding/)
- [Session Keepalive in Electerm: The Heartbeat Icon That Actually Keeps You Logged In](https://electerm.org/blogs/session-keepalive/)
