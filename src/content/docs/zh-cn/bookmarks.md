---
title: "保存、整理和分享连接"
---

在书签侧栏选择**新建**，选择协议，填写主机、端口和账号。给书签起一个在标签栏里容易识别的名字。如果 SSH 还要管理文件，启用 SFTP。保存后打开书签，先确认连接到的主机。

## 多台主机共用配置

在**设置 → 配置文件**中新建常用身份验证配置，再从书签的身份验证表单选择它。勾选**默认**后，新建书签会自动选中该配置。已有 OpenSSH 主机配置时，可以使用 SSH 配置导入功能，核对解析出的主机，再选择需要导入的条目。

## 整理书签树

可按项目或环境建分类。点击书签或分类标题旁的小方块选择图标。内置图标便于跨设备使用；本地图片路径要求每台机器上都有该文件。如果经常只想选中侧栏或历史记录中的一项，可以开启双击打开。

## 导出项目书签或更新已存密码

1. 在**设置 → 书签**点击树上方的铅笔，进入多选模式。勾选条目或分类，核对数量。
2. 点击**导出**保存所选条目。选择分类会包含子项。单个书签也可以复制为连接字符串或完整 JSON；分享前检查其中是否带有凭据。
3. 在服务器上更改密码后，打开**设置 → 密码**，编辑旧密码对应的条目。确认受影响的书签再保存，即可同步修改 Electerm 中的已存密码。

## Wiki 参考

- [新书签的默认配置](https://github.com/electerm/electerm/wiki/Default-Profile)

## 博客文章

- [书签和目录图标：给每台机器一张脸](https://electerm.org/blogs/bookmark-and-category-icons/cn/)
- [书签多选：一次删掉或导出十几条](https://electerm.org/blogs/bookmark-multi-select/cn/)
- [复制书签：一行字符串随处粘贴，或者整条记录导成 JSON](https://electerm.org/blogs/copy-bookmark-data/cn/)
- [双击打开书签：给习惯了"点两下才打开"的人](https://electerm.org/blogs/double-click-open-bookmark/cn/)
- [Electerm 密码管理：一页看全所有密码，一次改掉一整组](https://electerm.org/blogs/password-management/cn/)
