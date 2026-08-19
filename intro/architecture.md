---
title: Architecture
description: 9 包 monorepo 依赖链与构建顺序
order: 4
---

# Architecture

9 个 <Term name="Workspace" /> 包，~121K 行 TypeScript，怎么拼在一起？

## 依赖链

```mermaid
flowchart BT
  TEL["telemetry<br/>~935 LOC"]
  TUI["tui<br/>~16,739 LOC"]
  AI["ai<br/>~23,301 LOC"]
  AGENT["agent-core<br/>~12,658 LOC"]
  SB["session-backends/sqlite<br/>~2,389 LOC"]
  PROTO["protocol<br/>~1,236 LOC"]
  CLI_PKG["client<br/>~1,225 LOC"]
  SRV["server<br/>~2,299 LOC"]
  CA["coding-agent<br/>~59,384 LOC"]
  EVALS["evals<br/>~1,277 LOC"]

  TEL --> AI
  AI --> AGENT
  AGENT --> SB
  AGENT --> CA
  TUI --> CA
  AI --> CA
  PROTO --> CLI_PKG
  CLI_PKG --> SRV
  AI --> SRV
  AI --> EVALS
  CA --> EVALS
```

两条链：

- **主链**：telemetry → ai → agent-core → coding-agent。tui 作为 UI 层挂到 coding-agent。
- **远程链**：protocol → client → server。让 Pi 能跨进程/跨机器跑。

## 构建顺序

`package.json` 的 `build` script 固定了顺序：

```mermaid
flowchart LR
  TUI --> TEL2[telemetry]
  TEL2 --> AI
  AI --> AGENT
  AGENT --> SB[session-backends/sqlite]
  SB --> PROTO
  PROTO --> CLI_PKG[client]
  CLI_PKG --> SRV[server]
  SRV --> CA[coding-agent]
```

为什么 tui 先建？因为它依赖最少，能独立验证渲染层。telemetry 紧随其后是底层契约。ai 在 agent 前，因为 agent 调 ai 的 LLM API。

## 每个包的职责

| 包 | LOC | 职责 | 类比 |
|----|-----|------|------|
| `pi-telemetry` | 935 | 厂商中立遥测契约 | OpenTelemetry 类型定义 |
| `pi-tui` | 16,739 | 终端 UI 库，差分渲染 | Ink / Textual |
| `pi-ai` | 23,301 | 统一多 provider LLM API | Vercel AI SDK |
| `pi-agent-core` | 12,658 | agent loop、工具、状态 | 通用 agent runtime |
| `pi-session-backends/sqlite-node` | 2,389 | Node sqlite 会话后端 | 替代 JSONL 文件 |
| `pi-protocol` | 1,236 | 传输无关 CBOR 协议 | JSON-RPC 的二进制版 |
| `pi-client` | 1,225 | 远程会话客户端 | RPC 客户端 |
| `pi-server` | 2,299 | 远程会话服务器 | RPC 服务器 |
| `pi-coding-agent` | 59,384 | 编码 CLI、工具、扩展、会话 | Claude Code 本体 |
| `pi-evals` | 1,277 | 评测框架 | vitest-evals |

## coding-agent 内部分层

```mermaid
flowchart TB
  subgraph CA[pi-coding-agent]
    CLI["cli/ — 参数解析、项目信任"]
    CORE["core/ — 工具、扩展、会话、压缩"]
    MODES["modes/ — interactive/print/rpc/json"]
    UTILS["utils/ — git、图片、剪贴板"]
    EXT["extensions/ — llama-cpp 内置扩展"]
  end
  CLI --> CORE
  CORE --> MODES
  UTILS --> CORE
  EXT --> CORE
```

`core/` 是大头：tools/（7 个工具）、extensions/（扩展 API）、compaction/（压缩）、session-manager.ts（会话树）、system-prompt.ts、skills.ts、prompt-templates.ts。

## 代码示例

```jsonc
// Source: package.json（根）
{
  "name": "pi-monorepo",
  "private": true,
  "type": "module",
  "workspaces": [
    "packages/*",
    "packages/session-backends/*",
    "packages/coding-agent/examples/extensions/with-deps",
    "packages/coding-agent/examples/extensions/custom-provider-anthropic",
    "packages/coding-agent/examples/extensions/custom-provider-gitlab-duo",
    "packages/coding-agent/examples/extensions/sandbox",
    "packages/coding-agent/examples/extensions/gondolin"
  ]
}
```

npm workspaces 管理，`npm install` 在根目录一把装齐所有包依赖。

## 实践项

1. [架构对比分析](https://danieljohnmorris.com/writing/pi-vs-claude-code-coding-agent-landscape/) — Daniel John Morris 分析 Pi 和 Claude Code 的哲学分歧（极简 vs 电池全包）。判断标准：理解"功能在 prompt 里 vs 在 TypeScript 里"两种架构选择的后果。
2. [Token 成本对比](https://c-daniele.github.io/en/posts/2026-05-18-coding-harness-comparison/) — 三家 harness 的系统提示和工具 schema token 占比。判断标准：架构选择直接决定每 turn 的固定 token 成本。
3. [本地 AI 指南](https://insiderllm.com/guides/claude-code-vs-pi-agent-local-ai/) — InsiderLLM 对比 Pi 和 CC 在本地模型场景的表现。判断标准：极简架构对小模型更友好（窗口留给代码而非提示）。

## 参考资料

- 源码: `package.json`（根，workspaces 配置）
- 源码: `packages/coding-agent/src/core/`（主逻辑层）
- 源码: `packages/agent/src/harness/`（agent 运行时）
- [npm workspaces 文档](https://docs.npmjs.com/cli/v7/using-npm/workspaces)
