---
title: Mode Selection
description: 四种模式怎么选
order: 6
---

# Mode Selection

四种模式，按场景选。

## 决策树

```mermaid
flowchart TD
  A[要跑 Pi] --> B{要交互吗?}
  B -->|是| C[Interactive]
  B -->|否| D{要嵌入应用吗?}
  D -->|是| E{是 Node/TS?}
  E -->|是| F[SDK]
  E -->|否| G[RPC]
  D -->|否| H{要结构化输出?}
  H -->|是| I[JSON Event]
  H -->|否| J[Print]
```

## 对比表

| 维度 | Interactive | Print | RPC | JSON | SDK |
|------|-------------|-------|-----|------|-----|
| 用途 | 日常编码 | 脚本 | 进程集成 | 监控 | 嵌入应用 |
| 交互 | 完整 TUI | 无 | 双向 | 无 | 编程 |
| 语言 | - | - | 任意 | 任意 | Node/TS |
| 进程 | 独立 | 独立 | 独立 | 独立 | 同进程 |
| 性能 | - | - | 序列化 | - | 最快 |
| 持久 | 会话树 | 无 | 取决于实现 | 无 | 可选 |

## 何时用哪种

### Interactive

- 日常编码
- 要看工具调用展开
- 要 `/tree` 分支
- 要 steering

### Print

- CI/CD 一次性
- shell 管道
- 批量脚本

### RPC

- VSCode 扩展
- Go/Python 应用
- GUI 客户端

### JSON Event

- 实时监控
- 会话日志分析
- 接入告警系统

### SDK

- 嵌入自家产品
- 自动化批处理
- 需要 `noTools: "builtin"` 安全保证

## 代码示例

```bash
# Interactive
pi

# Print
pi -p "总结"

# RPC
pi --mode rpc

# JSON
pi --mode json -p "跑测试"
```

```typescript
// SDK
import { createAgentSession } from "@earendil-works/pi-coding-agent";
```

## 实践项

1. [Pi 官方文档](https://pi.dev/docs/latest) — 官方四种模式说明。判断标准：模式选择的官方建议。
2. [Pi SDK 指南](https://thomas-wiegold.com/blog/pi-coding-agent/) — SDK vs 其他模式。判断标准：嵌入式的场景。
3. [Pi 扩展指南](https://www.aibuilderclub.com/blog/pi-agent-extensions-guide) — OpenClaw 用 SDK 的理由。判断标准：实际选择依据。

## 参考资料

- 源码: `packages/coding-agent/src/modes/`
