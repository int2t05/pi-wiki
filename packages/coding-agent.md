---
title: pi-coding-agent
description: 主 CLI 包——交互模式、工具、会话、扩展加载
order: 1
---

# pi-coding-agent

最大的包（~59K LOC），Pi 的 CLI 主体。你装的 `pi` 命令就是这个。

## 职责

```mermaid
flowchart TB
  subgraph CA[pi-coding-agent]
    CLI["cli/<br/>参数解析、项目信任"]
    CORE["core/<br/>工具、扩展、会话、压缩"]
    MODES["modes/<br/>interactive/print/rpc/json"]
    UTILS["utils/<br/>git、图片、剪贴板"]
    EXT["extensions/<br/>llama-cpp 内置"]
  end
```

## core/ 内部

| 子目录 | 作用 |
|--------|------|
| `tools/` | 7 个工具实现 + <Term name="Mutation Queue" /> |
| `extensions/` | <Term name="ExtensionAPI" /> 全部类型 + loader + runner |
| `compaction/` | 压缩 + 分支摘要 |
| `session-manager.ts` | <Term name="Session Tree" /> + JSONL |
| `system-prompt.ts` | <Term name="System Prompt" /> 构建 |
| `skills.ts` | <Term name="Skill" /> 加载 |
| `prompt-templates.ts` | <Term name="Prompt Template" /> |
| `slash-commands.ts` | 内置斜杠命令 |

## 依赖

```mermaid
flowchart LR
  CA[coding-agent] --> AGENT[agent-core]
  CA --> AI[pi-ai]
  CA --> TUI[pi-tui]
  CA --> CLI_PKG[pi-client]
  CA --> PROTO[pi-protocol]
```

## 入口

```typescript
// Source: packages/coding-agent/src/index.ts
// 主包导出

// Source: packages/coding-agent/src/cli.ts
// CLI 入口，pi 命令

// Source: packages/coding-agent/src/rpc-entry.ts
// RPC 模式入口
```

## 导出

| 路径 | 内容 |
|------|------|
| `./` | 主 API（createAgentSession 等） |
| `./rpc-entry` | RPC 入口 |
| `./client` | 客户端 |

## 代码示例

```jsonc
// Source: packages/coding-agent/package.json
{
  "name": "@earendil-works/pi-coding-agent",
  "bin": { "pi": "..." },
  "dependencies": [
    "@earendil-works/pi-ai",
    "@earendil-works/pi-agent-core",
    "@earendil-works/pi-tui",
    // ...
  ]
}
```

## 实践项

1. [Pi 官方文档](https://pi.dev/docs/latest) — coding-agent 的官方文档。判断标准：本解析和官方的覆盖差异。
2. [Pi 源码导读](https://thomas-wiegold.com/blog/pi-coding-agent/) — Thomas Wiegold 的源码分析。判断标准：SDK 模式的实际用法。
3. [Token 成本对比](https://c-daniele.github.io/en/posts/2026-05-18-coding-harness-comparison/) — coding-agent 的极简提示成本优势。判断标准：架构选择的 token 账单影响。

## 参考资料

- 源码: `packages/coding-agent/src/`（全部源码）
- 源码: `packages/coding-agent/docs/`（30+ 篇官方文档）
