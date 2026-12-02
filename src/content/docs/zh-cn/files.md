---
title: "传输、比较和编辑文件"
---

## 通过 SSH 上传文件

1. 打开启用 SFTP 的 SSH 书签。切到 SFTP 标签，或点击 shell 上方的双矩形**分栏视图**，同时查看终端和文件。
2. 在两侧地址栏分别选择本地源目录和远程目标目录。先拖动一个小文件，观察传输队列，完成后核对目标文件的大小。
3. 下载时交换源和目标。遇到同名文件，先比较再决定覆盖或跳过。传输方式支持时，可以在队列中暂停、恢复或取消。

双击较小的远程文本文件可以直接编辑，保存前核对远程路径，重新打开确认修改。文件属性可查看大小、所有者和权限。比较时，选中两个扩展名相同的文件，右键选择**比较**。先看属性，再按需要查看文本内容差异。常用目录可以保存为地址书签。

## 让 SFTP 跟随终端目录

打开会话工具栏的回形针，在普通 shell 提示符下执行 `cd` 切换目录，观察远程文件面板是否跟随。当前路径依赖 shell 集成报告；嵌套 shell、全屏程序或特殊提示符可能影响识别。如果跳转不准确，关闭回形针，直接在地址栏输入路径。可在终端设置中为新会话指定默认行为。

## FTP、FTPS 和终端内传输

只有文件服务的主机可新建 **FTP** 书签，填写主机、账号和端口。FTPS 服务还需要勾选**安全连接**。使用 SSH 的 SFTP 请在 SSH 书签中启用。

将本地文件拖进 SSH 终端时，远端安装了对应接收程序就可以选 **trz** 或 **rz**。选择**粘贴路径**会把带引号的路径输入命令行。从远端发回文件可使用相应的 `tsz` 或 `sz`。拖入本地终端会输入文件路径。在两个远程位置之间传输前，核对两端会话名和目标目录。

可观看[终端与 SFTP 分栏演示](https://electerm.org/videos/electerm-terminal-and-sftp-split-view/)，对照同一标签中两个面板的操作。

## Wiki 参考

- [终端如何报告当前工作目录](https://github.com/electerm/electerm/wiki/How-Electerm-Gets-the-Current-Working-Directory-%28pwd%29-in-Terminal-When-%22SFTP-Follow-Terminal-Path%22-Is-Enabled)
- [目录跟随的局限](https://github.com/electerm/electerm/wiki/Warning-about-sftp-follow-ssh-path-function)

## 博客文章

- [Electerm 终端 + SFTP 分屏：点一下，两边一起看](https://electerm.org/blogs/terminal-sftp-split-view/cn/)
- [Electerm 拖文件进终端：trz/rz 上传，或只粘贴路径](https://electerm.org/blogs/drag-file-to-terminal/cn/)
- [SFTP 路径跟随终端：一个位置，两边同步看](https://electerm.org/blogs/sftp-path-follow-terminal/cn/)
