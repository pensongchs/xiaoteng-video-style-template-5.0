# 小滕视频风格模板5.0

以《买房先做减法再做加法》定版成片为视觉标准：通透实景、暖色强磨砂玻璃、语义抠图、连贯连接、节奏片头和分层片尾。26种默认版式与17款扩展共43款参与选版，机器检查重复次数、间隔和结构轮换。

![定版效果](previews/current/样张总览.jpg)

![全部MG](previews/current/全部MG总览.jpg)

安装入口为本目录 `SKILL.md`，自然语言调用“小滕视频风格模板5.0”。Codex安装：`$skill-installer 从 pensongchs/xiaoteng-video-style-template-5.0 安装根目录Skill`。已安装者需更新本目录全部文件，不能只覆盖SKILL.md。

- [出片标准](references/出片标准.md)
- [安装与运行](references/安装与运行.md)
- [版式目录](正片/references/版式目录.md)
- [MG选用规则](正片/references/文案匹配机制.md)
- [预览与基准](previews/current/README.md)

源码与少量压缩样张随包；不打包完整成片、原片、模型、node_modules、运行缓存和字体文件。字体与示例媒体按固定提交和SHA256按需下载；用户未提供视频时AI联网寻找高清实景；图片优先AI生成，不能生图时AI联网找高清图片。依赖按锁文件安装，不自动升级。新电脑先实际渲染样例并与预览对照。
