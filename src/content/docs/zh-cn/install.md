---
title: 安装 Electerm
description: 选择适合桌面系统的安装包，或通过包管理器安装。
---

在 [Electerm 下载页](https://electerm.org/#downloads)选择与操作系统和 CPU 架构对应的安装包。如需旧版本，可在[历史版本归档](https://history.electerm.org/releases/)中按版本号查找安装包和更新说明。

## 使用包管理器

| 平台 | 安装命令 |
| --- | --- |
| macOS（Homebrew） | `brew install --cask electerm` |
| Windows（WinGet） | `winget install electerm.electerm` |
| Linux（Snap） | `sudo snap install electerm --classic` |

使用 apt 或 dnf 的 Linux 用户可以按照 [Debian 软件仓库](https://repos.electerm.org/deb)或 [RPM 软件仓库](https://repos.electerm.org/rpm)的说明安装。

### 在 Fedora 上通过 Copr 安装

Fedora 用户也可使用 [Electerm Copr 仓库](https://copr.fedorainfracloud.org/coprs/zxdong262/electerm/)。先确认仓库支持当前 Fedora 版本和 CPU 架构，再运行以下命令。

```sh
sudo dnf copr enable zxdong262/electerm
sudo dnf install electerm
```

以后可运行 `sudo dnf upgrade electerm` 从 Copr 更新。

## 打开第一个会话

从应用菜单启动 Electerm。Windows 用户还可[在资源管理器中打开文件夹](/zh-cn/launch/#从-windows-资源管理器打开文件夹)。要在远程服务器上工作，请参阅[通过快速连接打开 SSH 会话](/zh-cn/quick-connect/)。

## 选择适合系统的构建并更新

在 Linux ARM64 上可以运行 `getconf PAGESIZE` 查看内存页大小。如果结果是 `65536`（64 KiB），请选择基于 Electron 44 或更高版本构建的 Electerm v8.0.6 或更新版本。

在 Linux 用 `uname -m` 检查架构，使用 `ldd --version` 检查 glibc，然后与发行文件匹配。旧发行版和使用不同 ABI 的 LoongArch 系统尤其需要核对。Windows 7 和旧 macOS 有单独标记的兼容包时请选择对应版本。官方下载页也提供 Android、HarmonyOS 和 iOS 入口。

从包管理器或商店安装的版本，通过原渠道更新。独立安装可使用应用内更新提示或重新安装新版。跨主版本迁移前先导出备份。GitHub 访问不畅时，可查阅 AtomGit 镜像的发行说明。

## 博客文章

- [如何在 Windows、macOS、Linux、Android 与 iOS 上安装与配置 Electerm](https://electerm.org/blogs/install-electerm/cn/)
- [Electerm 常规版与 Legacy 版的区别与选择指南](https://electerm.org/blogs/legacy-builds-guide/cn/)
- [Electerm 上架 AtomGit：国内高速下载镜像来了](https://electerm.org/blogs/atomgit-mirror/cn/)
