---
title: Install Electerm
description: Choose an installer for your desktop or install Electerm with a package manager.
---

Download the package for your operating system and CPU from the [Electerm downloads page](https://electerm.org/#downloads). If you need a specific older version, open that version in the [release archive](https://history.electerm.org/releases/) to see its installers and release notes.

## Install with a package manager

| Platform | Command |
| --- | --- |
| macOS with Homebrew | `brew install --cask electerm` |
| Windows with WinGet | `winget install electerm.electerm` |
| Linux with Snap | `sudo snap install electerm --classic` |

For Linux systems using apt or dnf, follow the instructions for the [Debian package repository](https://repos.electerm.org/deb) or the [RPM package repository](https://repos.electerm.org/rpm).

### Install on Fedora with Copr

The [Electerm Copr repository](https://copr.fedorainfracloud.org/coprs/zxdong262/electerm/) is another option on Fedora. Check that the repository lists your Fedora release and CPU architecture, then run these commands.

```sh
sudo dnf copr enable zxdong262/electerm
sudo dnf install electerm
```

Use `sudo dnf upgrade electerm` for updates from Copr.

## Open your first session

Launch Electerm from your applications menu. On Windows you can also [open a folder from Explorer](/launch/#open-a-folder-from-windows-explorer). To work on another machine, [open an SSH session with Quick Connect](/quick-connect/).

## Choose a build and keep it up to date

On Linux ARM64, run `getconf PAGESIZE` if you are unsure which build to use. For `65536` (64 KiB pages), use Electerm v8.0.6 or later with Electron 44 or newer.

On Linux, check your CPU with `uname -m` and the installed glibc with `ldd --version`. Match both against the release files, especially on older distributions and LoongArch systems with different ABIs. Windows 7 and older macOS releases have separately labeled builds where available. The platform download page also links to Android, HarmonyOS and iOS editions.

If you installed through a package manager or store, update through that channel. For a standalone installation, use the in-app update notification or install the new package over the existing version. Export a backup before a major-version migration. The AtomGit mirror is another source for project releases when GitHub is slow to reach.

## Blog walkthroughs

- [How to Install and Set Up Electerm on Windows, macOS, Linux, Android and iOS](https://electerm.org/blogs/install-electerm/)
- [Legacy vs Regular Builds in Electerm - What's Different and How to Choose](https://electerm.org/blogs/legacy-builds-guide/)
- [Electerm on AtomGit: Fast Download Mirror for Users in China](https://electerm.org/blogs/atomgit-mirror/)
