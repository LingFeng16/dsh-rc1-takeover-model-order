# @local/dsh-takeover-model-order

DSH **0.4.0-rc.1 与 0.4.0-rc.2** 共用的本地接管式模型界面排序插件。一个包、一份构建产物，同时为厂商级与模型条目级拖拽排序提供界面。

插件通过自带的 `cordis.patch.yml` 禁用内置 `ui-model-selection` / `ui-settings-models`，由插件内嵌的修补版官方客户端 bundle 提供设置页、底部模型选择器和 `/model`。不修改 DSH 安装目录。

> 仓库沿用了历史名称 `dsh-rc1-takeover-model-order`；自 0.2.0 起包名与支持范围已统一为两个版本，不再需要分别安装 rc.1 / rc.2 两个包。

## 支持版本

| DSH 版本 | 支持情况 |
|---|---|
| `0.4.0-rc.1` | ✅ 支持；与 rc.2 使用同一份修补后的 UI 代码 |
| `0.4.0-rc.2` | ✅ 支持；已使用本统一包完成隔离端到端验收 |

`engines.dsh` 精确声明为：

```json
"0.4.0-rc.1 || 0.4.0-rc.2"
```

只接受这两个版本；不会放行 rc.3 或其它未经验证的版本。两个版本的官方 `model-selection` / `settings-models` 客户端 `lib/client.js` 逐字节相同，插件在这份共同代码上应用相同的厂商排序补丁，并保留官方模型条目拖拽。

## 功能

- **厂商级拖拽排序**：在「设置 → 模型」拖动厂商行，统一调整设置页、底部模型选择器和 `/model` 的厂商分组顺序。
- **模型条目级拖拽排序**：保留并修复官方模型行拖拽；在可编辑厂商卡片中调整同一厂商的模型顺序，保存后生效。
- 完整保留模型选择器、`/model`、四个 `conversation.input.model.*` 子槽位、辅助模型设置、`modelDirectories` 服务与凭据 onboarding 配置。
- 全部排序与界面代码随插件分发，不依赖安装目录中的手改文件。

## 安装

### 1. 获取插件目录

克隆仓库或下载仓库 ZIP 并解压到一个**长期保留、之后不移动**的位置：

```bash
git clone https://github.com/LingFeng16/dsh-rc1-takeover-model-order.git
```

仓库根目录就是插件包目录，包含 `package.json`、`client.js`、`index.js` 与 `cordis.patch.yml`。安装会链接到这个目录；安装后不要删除、移动或重命名它。

### 2. 安装到对应版本的 DSH

1. 启动 DSH 0.4.0-rc.1 或 0.4.0-rc.2。
2. 打开 **插件 → 添加插件 → 选择本地目录**。
3. 选择插件目录（包含 `package.json` 的那一层）。
4. 安装/启用后**完全重启 DSH**。`dsh.profile.bundles` 只在启动时读取，仅刷新页面或重载渲染器不够。

不需要手工编辑目标 profile 的 `cordis.patch.yml`。本包自带 patch 会禁用内置 `ui-model-selection`、`ui-settings-models` 并插入单条 `takeover-model-order`。

> **从旧包升级**：如果之前安装过 `@local/dsh-rc1-takeover-model-order` 或 `@local/dsh-rc2-takeover-model-order`，请先停用/卸载旧包，再安装本包并完全重启。不要同时启用多个接管模型 UI 的包。旧包的厂商顺序保存在同一 `localStorage["dsh.model-provider-order.v1"]` 键中；模型条目顺序仍由 profile 配置保存。

高级用户也可将本目录作为本地依赖加入目标 profile，并把 `@local/dsh-takeover-model-order` 加入 `dsh.profile.bundles` 后重启。修改前先备份目标 profile 的 `package.json`、`pnpm-lock.yaml`、`cordis.patch.yml`。

### 3. 安装验收

重启后确认：

- 插件管理列表中 `@local/dsh-takeover-model-order` 为 active / 已生效；
- 底部模型选择器正常显示并可切换模型；
- 输入 `/model` 能打开模型选项；
- 「设置 → 模型」显示厂商列表、编辑/删除按钮与辅助模型区域；
- 至少两个可排序厂商时，厂商行出现可拖动握柄。

## 使用说明

### 厂商排序

1. 打开 **设置 → 模型**。
2. 按住厂商行左侧握柄或行标题区域上下拖动；目标行显示插入位置指示线。
3. 在目标行上半部松开为插入到其前，下半部松开为插入到其后。
4. 松开后立即保存，并同步到「设置 → 模型」列表、底部模型选择器分组与 `/model` 选项分组。

以下情况外层厂商拖动会暂停：页面不可写、只剩一个可排序厂商、正在编辑某个厂商卡片，或已打开「添加厂商」面板。先保存/取消编辑或关闭添加面板即可继续。

### 模型条目排序

1. 在 **设置 → 模型** 点击可编辑厂商卡片的编辑按钮，展开厂商编辑区。
2. 拖动折叠的模型条目调整同一厂商内的模型顺序。
3. 拖到目标位置松开后点击 **保存**；新顺序写入厂商配置，并同步到模型选择器和 `/model` 的模型列表。
4. 未保存就取消/关闭编辑卡时，草稿顺序不会写入配置。

编辑厂商卡片期间外层厂商行拖动自动停用。只读的 DeepSeek 账号目录没有模型条目拖拽入口；官方只读条目不会被插件改写。

### 保存、迁移与重置

- **厂商顺序**保存在当前 DSH 客户端来源的 `localStorage["dsh.model-provider-order.v1"]`，刷新、重载渲染器后保持。桌面端观测到的事实来源为 `_dsh-app://app`；Web 来源按 protocol/host/port 隔离。
- 若出现未记录的新厂商，会排在已保存厂商之后。把厂商拖回原顺序或清除该来源站点数据即可重置。
- **模型条目顺序**由官方保存流程写入 profile 配置，与厂商顺序存储位置不同。备份或迁移时请同时考虑 profile 配置和浏览器 localStorage。
- 本插件沿用既有存储键，不迁移旧包数据；卸载旧包后新包读取同一个厂商顺序键。

## 停用、卸载与回滚

- 在 DSH 插件管理页停用或卸载本插件，然后**完全重启 DSH**；或备份 profile 后移除本包依赖与 `dsh.profile.bundles` 条目并重启。
- 本包的禁用 patch 会随 bundle 一起失效，内置 `ui-model-selection` / `ui-settings-models` 自动恢复。
- 如从旧包升级，回滚时可重新安装对应版本的旧包并完全重启；无需恢复任何运行时补丁文件。

## 验证范围

- 上游两份官方 UI bundle 在 DSH 0.4.0-rc.1 与 rc.2 中逐字节相同；修补后的两份 bundle 嵌入本包。
- rc.2：本统一包在安装版 DSH 0.4.0-rc.2 隔离 web profile + 真实 headless Chrome 中 **44/44** 检查通过；真实 Windows desktop 也完成了真实指针厂商拖拽、localStorage 写入、设置页/下拉/`/model` 同步及原顺序还原。模型条目级拖拽与保存、重载持久化在隔离环境使用合成厂商完成。
- rc.1：同一修补 bundle 集在 DSH 0.4.0-rc.1 隔离环境 + 真实 headless Chrome 中 **44/44** 通过；统一包仅泛化外层注册标识与兼容声明，用标准 SemVer 范围同时接受 rc.1/rc.2。维护者已不在本机保留 rc.1 运行时，因此没有在 rc.1 上重复安装统一包本体。
- 隔离验证使用无密钥的本地合成厂商，不请求真实模型 API；未对其它后续版本作兼容承诺。

## 包内容与许可

- `client.js`：单次 `window.__ModuleLoader__.load` 注册，通过 `provides` 提供两份修补后的官方 UI bundle。
- `index.js`：Host 半，重建 `credentialOnboarding` volatile Config schema。
- `cordis.patch.yml`：禁用内置模型 UI 两行并插入本包。
- `vendor/`：Host Config schema 所需的 MIT 运行时助手（schemastery、cosmokit）。
- `BUILD-MANIFEST.json`：输入/输出 SHA-256 与修补说明。
- `THIRD_PARTY_NOTICES.md`、`LICENSE`：MIT 来源、版权与本地修改声明。

上游 DSH 客户端代码为 MIT；本包是本地社区接管包，不是 DeepSeek 官方发行物。
