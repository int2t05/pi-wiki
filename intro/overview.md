---
title: Overview
description: Pi Agent 是什么——极简开源编码智能体总览
order: 1
---

# Overview

<Term name="Harness" /> 是什么？Pi 就是一个——给 LLM 装上手脚的极简运行框架。

## 一句话定位

Pi 是一个开源（MIT）、终端原生的编码智能体 <Term name="Harness" />。它只给模型 4 个工具（`read`/`write`/`edit`/`bash`），系统提示只有 300-500 <Term name="Token" />，把 <Term name="Context Window" /> 几乎全留给你的代码。

## 关键数字

| 维度 | 值 | 来源 |
|------|-----|------|
| 语言/协议 | TypeScript，MIT 许可 | `LICENSE` |
| 代码量 | ~121,000 行 TS | 9 个 workspace 包合计 |
| 内置工具 | 4 默认 + 3 可选 | `packages/coding-agent/src/core/tools/index.ts` |
| 系统提示 | 300-500 token | `packages/coding-agent/src/core/system-prompt.ts` |
| LLM <Term name="API Adapter" /> | 10 种 | `packages/ai/src/api/` |
| Provider | 40+ | `packages/ai/src/providers/all.ts` |
| 扩展事件 | 35 个 | `packages/coding-agent/src/core/extensions/types.ts` |
| 运行模式 | 4 种 | interactive / print / rpc / sdk |

## 架构鸟瞰

```mermaid
flowchart TB
  subgraph "pi monorepo"
    TUI["pi-tui<br/>终端 UI"]
    AI["pi-ai<br/>40 provider 统一 API"]
    AGENT["pi-agent-core<br/>agent loop + session"]
    CA["pi-coding-agent<br/>CLI + 工具 + 扩展"]
    TEL["pi-telemetry<br/>遥测"]
    PROTO["pi-protocol<br/>RPC 协议"]
    CLI_PKG["pi-client<br/>RPC 客户端"]
    SRV["pi-server<br/>RPC 服务器"]
    SB["session-backends<br/>sqlite"]
  end
  TEL --> AI
  AI --> AGENT
  AGENT --> CA
  TUI --> CA
  AGENT --> SB
  PROTO --> CLI_PKG
  CLI_PKG --> SRV
  AI --> SRV
```

依赖方向从下往上：telemetry 给 ai 打底，ai 给 agent-core 提供 LLM 能力，agent-core 给 coding-agent 提供运行时。protocol/client/server 是远程会话的独立链。

## 4 个工具

```mermaid
flowchart LR
  U[用户输入] --> LOOP{Agent Loop}
  LOOP -->|读文件| READ["read"]
  LOOP -->|改文件| EDIT["edit"]
  LOOP -->|写新文件| WRITE["write"]
  LOOP -->|跑命令| BASH["bash"]
  READ --> LOOP
  EDIT --> LOOP
  WRITE --> LOOP
  BASH --> LOOP
  LOOP -->|无更多工具调用| DONE[返回结果]
```

<Term name="Agent Loop" /> 的工作方式：模型说"我要 read README.md"→框架执行→把内容喂回模型→模型说"我要 edit 它"→框架执行→……如此反复，直到模型不再调工具。

## 四种运行模式

| 模式 | 命令 | 用途 |
|------|------|------|
| Interactive | `pi` | 日常编码，完整 TUI |
| Print | `pi -p "query"` | 一次性脚本、CI/CD |
| RPC | `pi --mode rpc` | 非 Node 程序驱动 Pi |
| SDK | `import { createAgentSession }` | 嵌入你自己的应用 |

## 设计赌注

Pi 赌两件事：

1. **模型够强时，脚手架越少越好**。Claude Code 的 bash 工具描述有 ~10KB 安全策略；Pi 的只有 ~290 字符。Pi 信任模型，给它最小工具让它自己组合。
2. **用户要控制权**。Claude Code 替你做安全决定（5 种权限模式）；Pi 默认 YOLO，要闸自己加。

代价：前期要自己搭脚手架。收益：你拥有对 agent loop 的完整控制权。

## 代码示例

```typescript
// Source: packages/coding-agent/src/core/tools/index.ts
export type ToolName = "read" | "bash" | "edit" | "write" | "grep" | "find" | "ls";

// 默认只给 4 个
export function createCodingToolDefinitions() {
  return [read, bash, edit, write];
}

// --tools flag 可开启只读三件套
export function createReadOnlyToolDefinitions() {
  return [read, grep, find, ls];
}
```

## 实践项

> 以下资源含真实对比数据，供你建立判断标准。

1. [Pi vs Claude Code 对比](https://www.contextstudios.ai/comparisons/pi-agent-vs-claude-code) — Context Studios 的 8 维度打分表（系统提示大小、工具数、provider 灵活度等）。判断标准：极简设计在哪些维度赢、哪些维度输。
2. [Token 成本解剖](https://c-daniele.github.io/en/posts/2026-05-18-coding-harness-comparison/) — 三家 harness 单次 turn 的 token 账单（Pi 2768 vs CC 28407 vs OpenCode 12374）。判断标准：极简提示的成本优势量化。
3. [Pi Agent 概览教程](https://alejandro-ao.com/pi-agent-overview/) — Alejandro AO 的上手教程，含自我修改扩展演示。判断标准：Pi 的元能力（agent 改自己）是否对你的工作流有价值。

## 参考资料

- [pi.dev 官网](https://pi.dev)
- [GitHub 仓库](https://github.com/earendil-works/pi)
- 源码: `packages/coding-agent/src/core/tools/index.ts`
- 源码: `packages/coding-agent/src/core/system-prompt.ts`
