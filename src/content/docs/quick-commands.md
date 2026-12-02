---
title: Save a quick command
description: Create a reusable command and run it in the active terminal.
---

A quick command can run a command you often type or play back several steps in order. Try saving a command that prints the current directory.

1. Open **Settings → Quick commands** and add a quick command.
2. Name it **Show directory** and add a **command** step. Enter `pwd` for a POSIX shell or PowerShell. In Windows Command Prompt, enter `cd`.
3. Leave **Enter** enabled so the shell runs the command. Save it.
4. In a terminal tab, select **Q** in the footer and choose **Show directory**. The shell prints the working directory of that session.

## Build a command with more than one step

A **command** step types text and can press Enter. A **key** step sends a named key. **Wait for text** pauses until the terminal prints the expected prompt or the wait times out. **Ask for input** lets you supply a value at run time. A step’s delay is applied before it runs.

Use the record button in the quick-command panel to capture a short sequence, stop and review the steps, then name and save it. Recording captures typed input, including secrets; use an input step for values that should be supplied each time. Add labels to group commands, a shortcut for a frequent one, or a template for a date, time or clipboard value. Right-click to edit or choose the terminals where it should run.

## Wiki reference

- [Quick command steps, recording and groups](https://github.com/electerm/electerm/wiki/quick-commands)
- [Quick command templates](https://github.com/electerm/electerm/wiki/quick-command-templates)

## Blog walkthroughs

- [Quick Commands: One Button, Four Steps](https://electerm.org/blogs/quick-command-steps/)
