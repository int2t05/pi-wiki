---
title: Extension Lifecycle
description: 发现→加载→初始化→事件订阅→卸载
order: 2
---

# Extension Lifecycle

扩展从文件到运行的全过程。

## 发现

```mermaid
flowchart LR
  A["cwd/.pi/extensions/"] --> D[发现]
  B["~/.pi/agent/extensions/"] --> D
  C["-e 显式路径"] --> D
  D --> E[加载]
```

三种发现位置：

1. **项目级**：`<cwd>/.pi/extensions/`
2. **用户级**：`~/.pi/agent/extensions/`
3. **显式**：`pi -e ./my-ext.ts`

## 加载规则

```mermaid
flowchart LR
  A[extensions/ 目录] --> B{条目类型}
  B -->|直接 .ts/.js| C[加载文件]
  B -->|子目录| D{有 index.ts?}
  D -->|是| E[加载 index]
  D -->|否| F{有 package.json?}
  F -->|有 pi.extensions| G[按 manifest 加载]
  F -->|无| H[跳过]
```

用 <Term name="jiti" /> 即时转译 TypeScript，不用预编译。

## 初始化

```mermaid
sequenceDiagram
  participant L as Loader
  participant R as Runner
  participant E as 扩展

  L->>R: createExtensionRuntime()
  R->>R: bindCore(actions)
  L->>E: 调用 ExtensionFactory(pi)
  E->>R: registerTool / on / ...
  R->>R: 排队直到 bindCore
  R->>R: flush 队列
  R-->>L: ready
```

`bindCore` 把运行时的 stub 替换成真实实现，flush 排队的注册。

## 事件订阅

扩展注册的处理器按**订阅顺序**调用。

```typescript
// 扩展 A 先注册
pi.on("tool_call", handlerA);

// 扩展 B 后注册
pi.on("tool_call", handlerB);

// 事件触发时：handlerA 先，handlerB 后
```

## 热重载

```text
/reload
```

重新加载 keybindings、extensions、skills、prompts、themes、context 文件。不用重启 Pi。

## 卸载

会话结束时：

```mermaid
flowchart LR
  A[session_shutdown] --> B[清理扩展状态]
  B --> C[解绑事件]
  C --> D[释放资源]
```

## 代码示例

```typescript
// Source: packages/coding-agent/src/core/extensions/loader.ts
export function discoverAndLoadExtensions(configuredPaths, cwd, agentDir, eventBus) {
  // 1. 扫描三个位置
  // 2. 用 jiti 加载 .ts
  // 3. 调用 default export（ExtensionFactory）
}

// Source: packages/coding-agent/src/core/extensions/runner.ts
class ExtensionRunner {
  bindCore(actions) { /* 替换 stub */ }
  setUIContext(uiContext, mode) { /* 绑 UI */ }
  emit(event) { /* 按顺序调处理器 */ }
}
```

## 实践项

1. [Pi 官方扩展文档](https://pi.dev/docs/latest) — 官方加载机制说明。判断标准：发现位置的优先级。
2. [Pi 扩展指南](https://www.aibuilderclub.com/blog/pi-agent-extensions-guide) — in-process 加载的深度分析。判断标准：jiti 即时转译的优势。
3. [jiti 文档](https://github.com/unjs/jiti) — jiti 项目说明。判断标准：为什么 Pi 能直接加载 .ts。

## 参考资料

- 源码: `packages/coding-agent/src/core/extensions/loader.ts`
- 源码: `packages/coding-agent/src/core/extensions/runner.ts`
