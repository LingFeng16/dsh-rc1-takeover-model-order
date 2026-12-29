# Third-party and source notices / 第三方与来源说明

本插件包 `@local/dsh-rc1-takeover-model-order` 0.1.0 的目标是 **DeepSeek Harness (DSH) 0.4.0-rc.1**。
它是本地接管包，不是 DeepSeek 官方发行物。上游代码均为 MIT 许可；本包保留其版权与许可声明。

## 1. 上游 DSH client bundles（MIT）

上游项目：DeepSeek Harness 0.4.0-rc.1，`deepseek-ai/deepseek-harness`，MIT，Copyright (c) 2026 DeepSeek。

| 上游包 | 原版 rc.1 编译产物 | 本包中的形态 |
|---|---|---|
| `@deepseek-ai/dsh-client-ui-model-selection` | 107,423 字符 / 109,070 B；SHA-256 `d218636acc56e81a8f1062cc0bcf46611970138640949adf6878adeb52adc363` | `plugin/client.js` 内由 `provides` 暴露同名模块 id 的编译 factory |
| `@deepseek-ai/dsh-client-ui-settings-models` | 289,339 字符 / 307,938 B；SHA-256 `000f616488d9061591aab82c7bd91856c9fbe16219fe6b3d73dc9a91b347193c` | 同上 |

本地补丁候选（厂商级拖拽排序，来自工作区备份 `backups/20261228-rc1-provider-order/work`）：

- model-selection 候选：112,202 B，SHA-256 `7ecb4b98269883539358a3f52188618f18407592612540e70138fcfc5a045141`，原样嵌入。
- settings-models 候选：313,566 B，SHA-256 `463c3f79bd5fbd25656887377d8d5ca49dfae79db087a96bb31caddb0e7f37cf`。构建时额外做了一处**正确性修复**：外层厂商卡片的 `onDragStart` 在 `!canDragProviders`（展开任一厂商编辑卡时）原本调用 `event.preventDefault()`，会取消从内部官方模型条目冒泡上来的 `dragstart`，导致官方模型拖拽在真实浏览器中失效。构建后改为 `if(!canDragProviders)return;if(event.target.closest('button')!==null){event.preventDefault();return}`；修复后的 settings 编译体 SHA-256 为 `c9e4fc2dfa72a58f5f698b73d232ff9cab1a2303be27468ff6a55ba58ea64a3e`。
- 修改内容：localStorage 键 `dsh.model-provider-order.v1` 的共享厂商顺序；设置页厂商六点握柄与 HTML5 拖拽；model-selection 的 `pickerGroups`、下拉与 `/model` 选项读取同一顺序；保留 rc.1 官方模型条目级拖拽（`application/x-dsh-model-order` 等实现未替换）。

## 2. 本包新增代码（MIT）

- `plugin/index.js`：Host 半仅重建原 settings-models Host 的 `credentialOnboarding` volatile Config schema，使浏览器同步引用保持 `true` 默认值。
- `plugin/client.js` 外层生成包装：单个 `window.__ModuleLoader__.load({id: '@local/dsh-rc1-takeover-model-order', ...})` 注册，使用 `dsh-client-modules` 的 `provides` 暴露两份上游模块 id；根 Cordis 插件把两份原插件各自挂为子插件。
- `plugin/cordis.patch.yml`：通过官方 Loader patch 禁用内置 `ui-model-selection`、`ui-settings-models` 行并插入单条 host/client 行。
- 构建、隔离与验证脚本见上级目录 `tools/`。

## 3. 内嵌运行时助手（MIT）

- `plugin/vendor/schemastery.mjs`：来自 `@deepseek-ai/schemastery` 3.21.0 的 `lib/index.mjs`（MIT）；仅将 `@deepseek-ai/cosmokit` import 改为同目录 `./cosmokit.mjs`。
- `plugin/vendor/cosmokit.mjs`：来自 `@deepseek-ai/cosmokit` 1.11.0 的 `lib/index.js`（MIT）。
- 许可原文随包保存在 `vendor/LICENSE.schemastery`、`vendor/LICENSE.cosmokit`。

## 4. 未发生的事

- 未向 GitHub、npm 或任何远端发布/推送。
- 未修改 DSH 安装目录 `resources\app` 中的任何文件；安装目录既有手改 bundle 仅作为运行环境背景，验证另在还原为原版的干净影子副本上完成。
- 未安装到真实 desktop profile，未重启/终止桌面 DSH。
