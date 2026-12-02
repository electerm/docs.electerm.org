---
title: "备份书签并在设备间同步"
---

## 一次性迁移

在保存了目标配置的电脑上打开**数据同步**，导出 JSON 备份并妥善保存。在第二台电脑先导出已有数据，再导入备份。打开一个书签，检查一条快速命令和一个主题。私钥文件、背景图片等外部文件的路径也需要在新设备上有效。

## 设置定期同步

1. 选择后端和数据类别，包括书签与分类、配置文件、地址书签、快速命令、主题、工作区、触发器及部分设置。
2. 保存后端配置。先从持有正确数据的电脑**上传**。在接收设备上先预览远端数据，再下载。**下载会替换所选类别的本地数据。**
3. 核对上次同步时间并打开一个恢复的书签。确认后再启用**自动同步**，分别指定方向。编辑设备可选**更改时上传**；接收设备可选按时间间隔下载。

| 后端 | 需要准备 |
| --- | --- |
| GitHub | 一个秘密 gist、URL 末尾的 gist ID，以及具有 gist 范围的个人访问令牌。 |
| WebDAV | WebDAV 端点、账号和密码或应用密码；Nextcloud 使用该用户的 DAV 文件端点。 |
| 自建服务 | 兼容的 Electerm 同步服务、API URL、相同的 JWT 密钥和用户 ID。 |
| Electerm Cloud | 服务签发的同步令牌。 |
| Gitee | 令牌及 gist ID。新配置请先阅读项目对 Gitee 同步可用性的说明。 |

可选的同步加密密码保护书签和配置文件。单独保存密码，在接收端填写同一个值。快速命令等其他数据类别中仍可能包含明文。

## Wiki 参考

- [自动同步间隔和方向](https://github.com/electerm/electerm/wiki/Auto-data-Sync)
- [WebDAV 同步配置](https://github.com/electerm/electerm/wiki/WebDAV-sync)
- [自建同步服务接口](https://github.com/electerm/electerm/wiki/Custom-sync-server)
- [创建可访问 gist 的令牌](https://github.com/electerm/electerm/wiki/Create-personal-access-token)
- [创建秘密 gist](https://github.com/electerm/electerm/wiki/Create-secret-gist)
- [Gitee 同步可用性说明](https://github.com/electerm/electerm/wiki/gitee-data-sync-warning)

## 博客文章

- [Electerm 数据同步：一处配置，台台机器都一样](https://electerm.org/blogs/data-sync/cn/)
