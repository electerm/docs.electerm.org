---
title: "Send commands to several sessions and react to output"
---

## Send one line to selected tabs

Open the **batch input** box in the footer. Tick the intended terminal tabs, type a read-only command such as `hostname`, then press Enter. Confirm which hosts answered. Use this for a one-off command. **Mirror input** in a terminal’s toolbar broadcasts typing and pasted text to other open terminal panes until you turn it off. Turn it off before responding to an individual prompt.

## Wait for a prompt at SSH login

Try this on a test SSH bookmark whose remote account uses a POSIX shell. It asks for a color and prints the answer.

1. Open **Authentication → Run script**. Add a **Command** step with a 500 ms delay. Electerm waits before sending the command. Enter this as one line.

   ```sh
   printf 'Choose %s ' 'color>'; read -r color; printf 'Picked %s\n' "$color"
   ```

2. Add an **Expect** step. Enter `Choose color>` in **Text to match** and `blue` in **Response**. Electerm sends the reply and presses Enter when it finds that case-sensitive text anywhere in the current output line. A longer prompt such as `Step 1: Choose color>` also matches. The command above splits the prompt across two strings so its echo cannot trigger the reply.
3. Save and open a fresh connection. **Test connection** skips startup scripts. Look for `Picked blue`, then remove the test steps.

For successive prompts, add consecutive **Expect** steps in the order they appear. If a prompt fails to match within 10 seconds, Electerm warns you and stops the remaining steps. Check spelling and whether the program skipped a prompt.

**Responses are visible in the editor and saved with the bookmark.** To keep a password out of the bookmark, leave out its Expect step and type the password when prompted.

## React to a message with a trigger

In **Settings → Triggers**, create a rule and choose a text or regex match. Start with an observable action such as a notification and a distinctive string, then print that string in a test session. Set the scope and repeat or cooldown behavior before attaching a rule that sends input. If a rule fires repeatedly, check whether its action produces text that also matches the rule.

### Try a rule in just one tab

Open the footer’s **ƒx → This session** tab for a temporary rule. Choose text matching, enter `DOCS-DEMO-READY` as the match, and choose the notification action. In a POSIX shell, run `printf 'DOCS-DEMO-%s\n' READY`. Only the output contains the complete marker. The notification confirms the rule matched. Remove the rule there, or create a persistent version in the bookmark’s **Triggers** tab to reuse it for that host.

## Run a repeatable batch operation

Open **Batch Operation** in the sidebar. Paste an ordered JSON array into the editor. Replace the host and user with a test account whose key is loaded in your SSH agent. Run the workflow and check the host name in the new terminal.

```json
[
  {
    "name": "Connect",
    "action": "connect",
    "params": { "host": "server.example.com", "port": 22, "username": "alex", "useSshAgent": true }
  },
  { "name": "Check host", "action": "command", "command": "hostname", "prevDelay": 500 }
]
```

Each step has a display `name` and an `action`. Only `connect` nests its options under `params`. It opens an SSH tab. Use `privateKeyPath` for a key file or `profile` for a saved profile ID. Leave SFTP enabled for transfers.

| Action | Fields beside `name` and `action` |
| --- | --- |
| `command` | `command` contains the line sent to the terminal |
| `sftp_upload` | `localPath` is the source file and `remotePath` is the destination |
| `sftp_download` | `remotePath` is the source file and `localPath` is the destination |

Use absolute file paths. Optional `prevDelay` and `afterDelay` pause for milliseconds before or after a step. A delay cannot confirm that a command succeeded. Review each result in the log. Save the array as `workflow.json` and run `electerm -bo ./workflow.json` to repeat it from your shell.

## Blog walkthroughs

- [Using Expect in SSH bookmark startup scripts](https://electerm.org/blogs/ssh-bookmark-expect/)
- [Batch Input and Mirror Input in Electerm: Type Once, Drive Many Terminals](https://electerm.org/blogs/batch-and-mirror-input/)
- [Terminal Triggers in Electerm: Let the Terminal Answer Itself](https://electerm.org/blogs/terminal-triggers/)
