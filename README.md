# 自主迭代学习插件

一个纯本地的 DeepSeek Harness（DSH）插件包：把**短视频剪辑、内容起号、自我迭代巡检和产品图归档**四套方法固化成可长期调用的技能，并在会话里加入一段简洁的长期工作约定。适合做茶 / 农产品 / 生活方式内容的创作者，也适合想给自己搭一套「越用越顺手」工作流的 DSH 用户。

> 这是**通用脱敏版**：不含作者个人路径、账号、产品资料或台账记录。技能里的身份、路径和示例都是模板，使用时请替换成你自己的真实情况。

## 包含内容

| 技能 | 用途 |
|---|---|
| `chasi-video-craft` | 短视频剪辑手艺：节奏快慢、字幕分级、配音情绪、响度目标、抽帧质检、参考视频连续帧拆解；附《剪辑进化手册 v2》。 |
| `chasi-douyin-growth` | 茶 / 创作者账号起号：定位、内容三脚架、地推或探访连续剧、年轻化选题、小白科普、送礼、奶茶等；附实搜蒸馏 Playbook 与「先拍 5 条」执行卡。 |
| `chasi-self-iteration` | 自我迭代：台账、插件/技能来源审查、兼容验证、可回滚调教、巡检流程；附台账模板。 |
| `chasi-product-archive` | 产品图归档：目录结构、命名、哈希校验、备注与总览截图更新；附备注模板。 |

另外 `prompts/guidance.md` 会作为一段「长期工作约定」注入系统提示（剪辑默认值、发布前需授权、产品图归档、自我迭代边界等）；`docs/DETAIL.md` 是插件详情页说明。

## 安装

前置：已安装 DeepSeek Harness（桌面版或带 `plugin_manager` 的版本）。

1. 克隆或下载本仓库到本地：

   ```bash
   git clone https://github.com/lim4399775-spec/dsh-autonomous-iteration-learning.git
   ```

   或者点 GitHub 页面上的 **Code → Download ZIP** 并解压。

2. 安装插件（任选一种）：
   - **插件管理界面**：打开 DeepSeek Harness 的插件（Plugins）页面 → 添加/安装本地插件 → 选择上一步的文件夹；
   - **让 DSH 代理安装**：让代理调用 `plugin_manager`，`action: install_bundle`，`target` 填这个文件夹的绝对路径。

3. 如果提示需要重启，请**完全退出并重新打开 DSH**，让插件生效。

4. 验证：插件列表里应出现「自主迭代学习插件」；新会话中四个技能 `chasi-video-craft`、`chasi-douyin-growth`、`chasi-self-iteration`、`chasi-product-archive` 可以被调用。

## 自定义成你自己的

- 想让长期约定带上你的身份和口径：改 `prompts/guidance.md`；
- 固定产品图根目录：改 `skills/chasi-product-archive/SKILL.md` 顶部的「根目录」说明，或把自己的目录写进本地工作区 `AGENTS.md`；
- 改技能内容：直接编辑 `skills/*/SKILL.md` 与 `references/`，这就是一个普通 Markdown 包；
- 建议先点 Fork，再改自己的 fork。

## 目录结构

```text
.
├─ package.json            # DSH bundle 清单（dsh.bundle.patch）
├─ cordis.patch.yml        # 插入插件行 autonomous-iteration-learning
├─ index.js                # 注册 4 个技能 + 注入 guidance（纯本地、无依赖）
├─ prompts/guidance.md     # 长期工作约定（注入系统提示）
├─ locale/{zh,en}.json     # 插件标题/描述
├─ docs/DETAIL.md          # 插件详情页文档
├─ icon.svg                # 原创图标
└─ skills/
   ├─ chasi-video-craft/        # 剪辑手艺 + 剪辑进化手册
   ├─ chasi-douyin-growth/      # 茶内容起号 + Playbook + 先拍5条
   ├─ chasi-self-iteration/     # 自我迭代流程 + 台账模板
   └─ chasi-product-archive/    # 产品图归档 + 备注模板
```

## 隐私与权限

- 纯本地：没有外部依赖、没有 install 脚本、不发起网络请求、不读取凭据或账号信息，也没有任何后台定时器。
- 只是注册技能与一段系统提示；卸载插件后这些注册随之释放。
- 发布内容、向外发消息、删除文件前，工作约定要求先得到你的明确授权；实际行为以 DSH 自身的权限与工具设置为准。

## 说明与来源

- 内容来自作者在 2026-12 整理的学习笔记：B 站剪辑教学视频要点、抖音公开搜索观察、DSH 插件审查记录等。Playbook 中的点赞数、时长等为当时公开可见数据，仅作方向参考，会随时间变化。
- 只蒸馏方法，不照搬他人原文、镜头或编造经历；涉及第三方账号的数据均为公开观察，不包含任何私人信息。
- 本仓库为**通用脱敏版**。

## License

[MIT](./LICENSE)
