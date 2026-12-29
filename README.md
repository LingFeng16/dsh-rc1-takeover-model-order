# @local/dsh-rc1-takeover-model-order

DSH **0.4.0-rc.1** 的接管式模型 UI 插件：把已打本地补丁的 rc.1 `model-selection` 与 `settings-models` 客户端编译产物打包成**单个插件、单个 bundle、一次安装**，通过 bundle 自带 `cordis.patch.yml` 禁用两个内置模型 UI 行并由自己提供全部功能。

- 厂商级拖拽排序：设置 → 模型页厂商卡片六点握柄；顺序写入 `localStorage["dsh.model-provider-order.v1"]`；模型下拉、`/model` 弹出列表、设置页共用同一顺序。
- 官方模型条目级拖拽保留并修复：展开厂商编辑卡后，内部模型条目仍可原生拖拽排序并随“保存”写入配置。
- 完整保留原编译产物能力：composer 模型 seat、`/model` 命令、四个 `conversation.input.model.*` child slots、设置页、模型编辑、辅助模型区、`modelDirectories` 服务、凭据 onboarding 同步配置。
- 不依赖安装目录中已被手改的两个 `lib/client.js`；安装目录文件无需也不应修改。

## 安装 / 启用（尚未在真实 desktop profile 执行）

1. 将本目录（`plugin/`，安装后不要删除或移动）交给 DSH：打开 **插件 → 添加插件 → 选择本地目录**，选到本目录；或在目标 profile 执行本地依赖安装并把 `"@local/dsh-rc1-takeover-model-order"` 加入 `dsh.profile.bundles`。
2. **完全重启 DSH**（`dsh.profile.bundles` 仅启动时读取）。无需再手工编辑目标 profile 的 `cordis.patch.yml`：本包的 `cordis.patch.yml` 会禁用 `ui-model-selection` 与 `ui-settings-models` 并插入 `rc1-takeover-model-order`。
3. 验收：模型下拉出现且可拖拽设置页厂商行；`/model` 可选模型；DevTools 中 `[data-slot="conversation.input.model"]` 的 `data-plugin` 为 `@local/dsh-rc1-takeover-model-order`，boot graph 不再含两个内置模型 UI 包。

要求：`engines.dsh = "0.4.0-rc.1"`。本包绑定 rc.1 编译产物与 slot/row id，升级 DSH 后需按新版本重建，不应强行加载。

## 回滚

在插件的管理页停用/卸载本插件（或移除 profile 依赖与 `dsh.profile.bundles` 条目）后重启 DSH。两个内置模型 UI 行随本 bundle 的禁用 patch 一起失效，恢复官方原行为。若只需临时恢复，可先备份再移除本 bundle 条目。

## 目录

- `client.js`：构建生成；单条 `window.__ModuleLoader__.load` 注册，`provides` 内嵌两份打补丁的 rc.1 编译 factory。
- `index.js`：Host 半（仅 `credentialOnboarding` volatile Config schema）。
- `cordis.patch.yml`：bundle patch（禁用内置两行 + 插入本包）。
- `vendor/`：Host Config schema 所需 MIT 小助手（schemastery + cosmokit）。
- `BUILD-MANIFEST.json`：构建输入/输出哈希与修复说明。
- `THIRD_PARTY_NOTICES.md`、`LICENSE`：MIT 来源与改动说明。

## 已知边界

- 运行验证只在隔离 DSH 0.4.0-rc.1 **web profile** + 隔离 DSH_HOME + 真实 headless Chrome 完成；未安装到真实 desktop profile、未重启桌面进程，也未验证 desktop-host 组合。
- 未进行真实模型 API 调用、保存真实 API Key、登录或模型生成；隔离验证用合成的无密钥本地 mock 厂商。
- 升级 DSH、其他版本、实时 HMR 换包、重新安装后 localStorage 跨源延续等未验证；厂商顺序 localStorage 按 origin 隔离。
- 详细实测、证据和限制见上级目录 `REPORT.md`。
