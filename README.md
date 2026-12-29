# @local/dsh-rc1-takeover-model-order

DSH **0.4.0-rc.1** 的接管式模型界面插件：把带本地补丁的 rc.1 `model-selection` 与 `settings-models` 客户端编译产物打包成**单个插件、单个 bundle、一次安装**。插件的 `cordis.patch.yml` 会禁用两个内置模型 UI 行，并由插件自己提供完整界面。

主要能力：

- **厂商级拖拽排序**：在「设置 → 模型」拖动厂商卡片，统一调整设置页、底部模型选择器和 `/model` 的厂商分组顺序。
- **模型条目级拖拽排序**：保留并修复 rc.1 官方模型行拖拽；在可编辑厂商卡片中调整模型顺序，保存后生效。
- 完整保留原编译产物的能力：composer 模型选择器、`/model` 命令、四个 `conversation.input.model.*` 子槽位、模型设置页、模型编辑、辅助模型区、`modelDirectories` 服务与凭据 onboarding 配置。
- 不依赖修改 DSH 安装目录中的内置 `lib/client.js`；界面与排序逻辑全部随插件分发。

## 环境要求

- **DSH 0.4.0-rc.1**（`engines.dsh` 精确锁定）。本包绑定 rc.1 的编译产物与内部 slot/row 标识，不应强行安装到其它版本。
- 支持运行 DSH 客户端插件的环境；本包的目标平台为 `web` 客户端。

## 安装

### 1. 获取插件目录

直接克隆仓库，或下载仓库 ZIP 后解压到一个**长期保留、之后不移动**的位置：

```bash
git clone https://github.com/LingFeng16/dsh-rc1-takeover-model-order.git
```

仓库根目录就是插件包目录，里面包含 `package.json`、`client.js`、`index.js` 与 `cordis.patch.yml`。如果使用发布 ZIP 解压，对应的是其中的 `plugin/` 目录。

> 本地安装会链接到这个目录；安装后不要删除、移动或重命名该目录。

### 2. 在 DSH 中添加本地插件

1. 完全启动 DSH 0.4.0-rc.1。
2. 打开 **插件 → 添加插件 → 选择本地目录**。
3. 选择上一步的插件目录（包含 `package.json` 的那一层）。
4. 安装/启用后，**完全重启 DSH**。`dsh.profile.bundles` 只在启动时读取，仅刷新页面或重载渲染器不够。

不需要手工编辑目标 profile 的 `cordis.patch.yml`。本包自带的 `cordis.patch.yml` 会：

- 禁用内置 `ui-model-selection` 与 `ui-settings-models`；
- 插入插件自己的 `rc1-takeover-model-order` 条目，由本插件接管模型选择器、`/model` 与模型设置页。

高级用户也可以手动把本目录作为本地依赖安装到目标 profile，并把 `@local/dsh-rc1-takeover-model-order` 加入 `dsh.profile.bundles` 后重启。修改 profile 前建议先备份 `package.json`、`pnpm-lock.yaml` 与 `cordis.patch.yml`。

### 3. 安装验收

重启后确认：

- 底部模型选择器正常显示并可切换模型；
- 输入 `/model` 能打开模型选项；
- 「设置 → 模型」显示厂商列表、模型编辑与辅助模型区域；
- 至少两个可排序厂商时，厂商行左侧出现六点握柄。

开发调试时还可在 DevTools 检查：`[data-slot="conversation.input.model"]` 的 `data-plugin` 应为 `@local/dsh-rc1-takeover-model-order`，启动图不再加载两个内置模型 UI 包。

## 使用说明

### 厂商排序

1. 打开 **设置 → 模型**。
2. 找到要移动的厂商行，按住左侧六点握柄或行标题区域向上/下拖动。
3. 目标行会显示插入位置指示线；在目标行上半部松开为插入到其前，下半部松开为插入到其后。
4. 松开鼠标后新顺序立即保存，并同步到：
   - 「设置 → 模型」厂商列表；
   - 底部模型选择器的厂商分组；
   - `/model` 弹出列表的厂商分组。

以下情况厂商行拖动会暂停，避免与编辑操作冲突：当前页面不可写、只剩一个可排序厂商、正在编辑某个厂商卡片，或已打开「添加厂商」面板。先保存/取消编辑或关闭添加面板即可继续拖动。

### 模型条目排序

1. 在 **设置 → 模型** 中点击可编辑厂商卡片上的编辑按钮，展开厂商编辑区。
2. 找到折叠显示的模型条目；可拖动条目调整同一厂商内的模型顺序。
3. 拖到目标位置后松开，然后点击 **保存**。保存成功后，新顺序会写入该厂商配置，并同步到模型选择器和 `/model` 的模型列表。
4. 未保存就取消/关闭编辑卡时，草稿顺序不会写入配置。

编辑厂商卡片期间外层厂商行拖动会自动停用；官方只读的 DeepSeek 账号目录没有模型条目拖拽入口。模型顺序由官方配置保存流程持久化，与厂商顺序的存储位置不同。

### 顺序如何保存与重置

- **厂商顺序**保存在当前 DSH 客户端来源的 `localStorage["dsh.model-provider-order.v1"]`，刷新页面、重载渲染器和正常重启后都会保留。若出现未记录过的新厂商，它会在已保存顺序之后按默认规则排列。
- 厂商顺序按浏览器来源（origin）隔离：切换 Web 端口或更换桌面客户端来源后可能看不到旧顺序。清除该来源的站点数据，或在设置页把厂商拖回原顺序即可重置。
- **模型条目顺序**随厂商配置保存，由 profile 配置持久化；重新拖动并保存即可修改。
- 备份或迁移前请同时考虑 profile 配置与浏览器 `localStorage`。

## 停用、卸载与回滚

- 在 DSH 插件管理页停用或卸载本插件，然后**完全重启 DSH**；也可以在备份 profile 后移除本包依赖与 `dsh.profile.bundles` 条目并重启。
- 本包自带的禁用 patch 会随 bundle 一起失效，内置 `ui-model-selection` 与 `ui-settings-models` 会自动恢复，模型选择器、`/model` 和设置页回到官方行为。
- 卸载前建议记录/备份 profile 配置；已保存的模型顺序在配置中，厂商顺序在对应来源的 `localStorage` 中。

## 兼容性与已知边界

- 运行验证只在隔离 DSH **0.4.0-rc.1 web profile**、隔离 `DSH_HOME` 与真实 headless Chrome 中完成；尚未在真实 desktop profile / desktop-host 组合中安装验证。
- 隔离验收未调用真实模型 API、未使用真实 API Key、未登录或生成模型；测试使用合成的无密钥本地 mock 厂商。
- 其它版本、升级后直接沿用、实时 HMR 换包以及不同来源之间的 `localStorage` 迁移未验证。升级 DSH 后应使用新版本原版编译产物重新构建补丁并复验，不要强行加载。
- 本插件接管的是模型相关界面与排序逻辑；其它 DSH 插件若向官方模型子槽位贡献内容，本包保留同样的子槽位声明与模型目录服务，但真实 desktop profile 的其它插件组合尚未回归。

## 目录

- `client.js`：客户端主入口，单条 `window.__ModuleLoader__.load` 注册并通过 `provides` 内嵌两份 rc.1 编译 factory。
- `index.js`：Host 半，提供 `credentialOnboarding` volatile Config schema。
- `cordis.patch.yml`：禁用两个内置模型 UI 行并插入本插件。
- `vendor/`：Host Config schema 所需的 MIT 运行时助手（schemastery、cosmokit）。
- `BUILD-MANIFEST.json`：构建输入/输出哈希与补丁修复说明。
- `THIRD_PARTY_NOTICES.md`、`LICENSE`：MIT 来源、版权与本地修改说明。

本插件是本地社区接管包，不是 DeepSeek 官方发行物；上游 DSH 代码采用 MIT 许可，详见 `THIRD_PARTY_NOTICES.md`。
