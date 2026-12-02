---
title: "Monitor bar and info panel"
description: Watch a host's CPU, memory, disk, network and uptime without leaving the terminal.
---

Electerm can sample the machine behind a session and show it in the window chrome instead of your scrollback. Two surfaces read the same data: a compact **monitor bar** above the footer, and a fuller **info panel** in the right sidebar.

| | Monitor bar | Info panel |
| --- | --- | --- |
| Where | Strip above the footer, spanning the terminal | Right sidebar, overlay or pinned dock |
| Opened by | **Settings → Terminal → Monitor bar** | The chart icon in the terminal footer |
| Sessions | SSH only | Any session, including a local terminal |
| Shape | Nine glanceable items | Full tables, sections you choose |

While the info panel is open on a tab, the monitor bar hides so the same numbers are not shown twice. Close the panel and the bar returns with its history intact.

## Turn on the monitor bar

Enable **Settings → Terminal → Monitor bar**, then open an SSH tab. The setting ships off: the bar runs small commands on the remote host every few seconds, and Electerm does not poll a server you did not ask it to poll. A bookmark's SSH tab also has a **disable monitor bar** switch to opt one host out. The host needs a Linux-style `/proc` and `/sys`; a minimal container or busybox system may lack some commands, and those items are marked unavailable.

| Item | Example | Refresh |
| --- | --- | --- |
| hostname | `web-01` | once per session |
| cpu | `CPU 37%` | 5s |
| cpu history | sparkline of the last five minutes | 5s |
| memory | `Mem 3.2 GiB / 15.6 GiB` | 5s |
| upload / download | `↑ 1.2 MiB/s` `↓ 4.6 MiB/s` | 5s |
| uptime | `Up 12d 06h` | 5s |
| users | `zxd +2` | 30s |
| disks | `/:43% /home:18% /var:91%` | 10s |

Hover over the bar to reveal a **filter** (choose which items show) and a **close** button. On touch devices the controls are always visible.

Values are color-coded: warning at 80% and critical at 90%, with a five-point margin before a level drops back, so a value hovering on a threshold does not blink. Warning and critical items grow a small triangle.

## Click an item for detail

Hovering an item opens a popover; click to pin it, press Escape to close. Clicking a value cell copies it.

- **cpu** — current, average, min and max over five minutes, a history chart, and the top ten processes by CPU, each row with a kill button that asks for confirmation.
- **memory** — used, available, total and swap. On kernels older than 3.14 the popover says **compatibility memory** and uses `MemFree`.
- **upload / download** — per-interface rates and totals; the default-route interface is marked with `*`.
- **uptime** — uptime and the boot time as a wall-clock timestamp.
- **users** — one row per login session: user, TTY, login time and source address.
- **disks** — one row per mount with used, available, total and filesystem.
- **hostname** — hostname, address, OS, kernel, architecture and shell version.

The **info** button at the bottom of a popover opens the info panel.

## Read the info panel

Open the panel from the chart icon in the footer. It is per session: switch tabs and it shows that tab's machine. By default it overlays the right side; pin it to dock it and squeeze the terminal instead.

The top of the panel holds the terminal's own detail: the session ID, the **save terminal log to file** switch, the timestamp switch (shown while logging), the resolved log path with a reveal button, and the section filter. Below it, the selected sections always appear in the same order:

| Section | Contents |
| --- | --- |
| hostname | hostname, address, OS, kernel, arch, shell |
| uptime | uptime, boot time |
| cpu | current / average / min / max, chart, top processes |
| mem | used, available, total, swap |
| activities | full process table, sorted by CPU or memory |
| network | every interface, rates and totals |
| disks | every mount, not just the first three |
| users | every login session |

The default selection is uptime, cpu, mem, activities, network and disks; enable users when you need it.

For a **local terminal**, the hostname section is resolved through the app with no shell command — macOS, Windows and Linux version, hostname, kernel, architecture and shell. Live metrics (CPU, memory, disk) come from `/proc` and `/sys` on the remote Linux host, which is why the monitor bar is SSH-only.

If you share your screen or paste the panel into a ticket, turn on **hide IP** to strip addresses from the hostname, network and users tables at once.

## Track a value specific to one server

In an SSH bookmark's **Watchers** tab, add a name, a short read-only command and a refresh interval (1–3600 seconds, default 5). For example, `df -h /srv` reports space used by the filesystem containing `/srv` on a Linux server where that path exists. A `watch -n …` or `while true; do …; done` wrapper is unwrapped automatically — enter a command that returns once. Save and reconnect, then inspect the watcher in the monitor bar or info panel; its raw output appears with refresh and copy controls. Disable the watcher when you no longer need the samples.

## How the sampling behaves

Nothing is typed into your shell and no second connection is opened:

- Every probe is a separate exec request on the existing SSH connection, with a 5-second timeout. Nothing appears in your scrollback or shell history.
- A command that is not found marks that section unavailable and stops polling it. Other failures keep the last good value, marked stale with its reading time, and back off up to one minute between attempts.
- Polling stops while the window is not visible.
- CPU history keeps the last 60 samples (five minutes); the sparkline breaks where samples are missing.
- CPU and network rates are computed from counter deltas, so the first sample shows no value. Upload/download follow the default-route interface only.
- Disk listings skip pseudo filesystems; the bar shows the first three mounts by priority (`/` first), the panel shows all.

## Blog walkthroughs

- [Monitor Bar and Info Panel: Watch a Server Without Typing top](https://electerm.org/blogs/monitor-bar-and-info-panel/)
- [Workspaces in Electerm: Save a Layout and Its Sessions, Restore Them in One Click](https://electerm.org/blogs/workspace-feature/)