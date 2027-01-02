---
title: "备份书签并在设备间同步"
---

## 一次性迁移

在保存了目标配置的电脑上打开**数据同步**，导出 JSON 备份并妥善保存。在第二台电脑先导出已有数据，再导入备份。打开一个书签，检查一条快速命令和一个主题。私钥文件、背景图片等外部文件的路径也需要在新设备上有效。

在移动端，导出后可在**已保存**通知中查看 `.json` 文件名。系统返回保存路径时，通知也会显示所在目录。恢复备份时选择**数据同步 → 从文件导入**。若文件被判定为无效备份，Electerm 会保留已有数据。单个书签请使用[书签导入功能](/zh-cn/bookmarks/#导出项目书签或更新已存密码)。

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

## 检查上传和存储限制

使用 **Electerm Cloud** 或**自建服务**时，Electerm 会检查每次上传的数据量，上限为 **2 MiB**（2,048 KiB）。同一次请求中选中的所有数据合并计算。其他后端各有自己的限制。

| 提示 | 处理方法 |
| --- | --- |
| 上传量超过上限的 80%，但未超过 2 MiB | 本次上传成功。下次同步前检查所选的数据类别。 |
| 同步数据过大 | Electerm 已停止上传。先导出备份，取消勾选可留在本机的数据类别，再重试。在其他设备下载前，先确认最近一次同步成功的时间。 |
| 同步成功，但存储用量接近上限（仅限 Electerm Cloud） | 查看 Electerm Cloud 报告的存储用量。该用量按压缩和加密后的大小计算。下次上传可减少所选的数据类别。 |

## Wiki 参考

- [自动同步间隔和方向](https://github.com/electerm/electerm/wiki/Auto-data-Sync)
- [WebDAV 同步配置](https://github.com/electerm/electerm/wiki/WebDAV-sync)
- [自建同步服务接口](https://github.com/electerm/electerm/wiki/Custom-sync-server)
- [创建可访问 gist 的令牌](https://github.com/electerm/electerm/wiki/Create-personal-access-token)
- [创建秘密 gist](https://github.com/electerm/electerm/wiki/Create-secret-gist)
- [Gitee 同步可用性说明](https://github.com/electerm/electerm/wiki/gitee-data-sync-warning)

## 博客文章

- [Electerm 数据同步：一处配置，台台机器都一样](https://electerm.org/blogs/data-sync/cn/)
