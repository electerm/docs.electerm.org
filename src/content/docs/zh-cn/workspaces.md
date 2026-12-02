---
title: "排列会话并查看主机状态"
---

## 为项目保存工作区

1. 在标签栏打开**布局**下拉菜单，选择窗格排列方式。
2. 在目标窗格打开已保存的书签。工作区保存书签引用；要在下次恢复临时连接，先将其保存为书签。
3. 返回**布局 → 工作区 → 保存**，选择**另存为新工作区**并命名。以后更新同一布局可选择覆盖。
4. 加载其他工作区前先处理当前任务：加载时会关闭现有标签，再根据保存的书签新建会话。正在运行的 shell 进程及滚动记录不包含在布局中。

在启动设置中可选一个工作区，或者选若干要打开的书签。启动顺序依次是选中的工作区、选中的书签、默认标签页设置。需要登录操作系统就运行 Electerm 时，另外配置系统的登录项或启动应用。

## 检查 SSH 主机为何变慢

在**设置 → 终端 → 监控栏**中启用监控，打开 SSH 标签查看 CPU、内存、磁盘和网络情况。悬停可看详情，单击可固定。打开**信息**面板会显示更完整的表格，此时紧凑监控栏会收起。指标来自在该主机上定期执行的采集命令。本地终端的信息面板显示本机情况。

右侧面板也可显示 AI、历史和快速命令。使用历史或快速命令面板的移动按钮将其停靠到右侧，固定后便可与终端并排查看。

## 监控某台主机的特定指标

在 SSH 书签的 **Watchers** 标签中填写名称、简短的只读命令和刷新间隔。例如，在有 `/srv` 目录的 Linux 主机上，可用 `df -h /srv` 查看该目录所在文件系统的空间。保存并重连，在监控栏或信息面板查看结果。Electerm 会定时轮询，命令本身应执行一次就返回。用完可停用该监控项。

[工作区演示](https://electerm.org/videos/electerm-workspace/)展示了布局和保存按钮的位置。

## Wiki 参考

- [工作区保存与加载](https://github.com/electerm/electerm/wiki/Workspace-Feature)
- [系统登录时启动 Electerm](https://github.com/electerm/electerm/wiki/Autorun-electerm-when-login-to-os)

## 博客文章

- [Electerm 工作区：把一套布局和里面的会话存下来，一键还原](https://electerm.org/blogs/workspace-feature/cn/)
- [Electerm 启动时到底会打开什么：默认标签、书签，还是一整个工作区](https://electerm.org/blogs/startup-behavior/cn/)
- [监控条与信息面板：不用敲 top 也能盯住服务器](https://electerm.org/blogs/monitor-bar-and-info-panel/cn/)
- [命令历史与快捷命令可以停靠到右侧栏了](https://electerm.org/blogs/cmd-history-quick-commands-right-panel/cn/)
