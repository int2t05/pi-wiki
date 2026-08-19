---
title: pi-telemetry
description: 厂商中立遥测契约
order: 5
---

# pi-telemetry

~935 LOC。最小但最底层的包——定义遥测数据结构。

## 职责

```mermaid
flowchart LR
  A[agent 运行] --> B[产生事件]
  B --> C[telemetry 契约]
  C --> D[适配器导出]
  D --> E[OTLP / 其他]
```

不收集数据，只定义**数据长什么样**。实际导出靠适配器。

## 模块

| 文件 | 作用 |
|------|------|
| `src/memory.ts` | 内存适配器（测试用） |
| `src/noop.ts` | 空操作适配器（默认） |
| `src/testing/conformance.ts` | 适配器一致性测试 |

## 导出

| 路径 | 内容 |
|------|------|
| `./` | 主契约 |
| `./testing` | 测试工具 |

## 为什么独立成包

```mermaid
flowchart BT
  TEL[telemetry] --> AI[pi-ai]
  AI --> AGENT[agent-core]
```

telemetry 在最底层，ai 依赖它。如果放在 ai 里，agent-core 只想要遥测类型却被迫拉入整个 ai 包。独立出来避免循环依赖。

## 隐私

Pi 的遥测**默认关闭**。开启需要显式配置适配器。安装遥测（`PI_TELEMETRY=0` 关闭）只统计安装次数，不含使用数据。

## 代码示例

```typescript
// Source: packages/telemetry/src/index.ts
// 类型定义和适配器接口
```

## 实践项

1. [Pi 安全文档](https://github.com/earendil-works/pi/blob/main/SECURITY.md) — 仓库的 SECURITY.md 说明遥测边界。判断标准：Pi 收什么不收什么。
2. [Pi 平台审查](https://petronellatech.com/blog/pi-dev-platform-review/) — Petronella Tech 企业视角的隐私评估。判断标准：遥测设计对企业是否可接受。
3. [OpenTelemetry 规范](https://opentelemetry.io/docs/specs/) — 遥测契约的工业标准。判断标准：Pi 的契约是否符合 OTLP 模式。

## 参考资料

- 源码: `packages/telemetry/src/`
- 源码: `SECURITY.md`（根目录）
