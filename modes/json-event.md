---
title: JSON Event Mode
description: 结构化事件流输出
order: 4
---

# JSON Event Mode

`pi --mode json`。输出结构化事件流，便于程序消费。

## 输出格式

每行一个 JSON 事件：

```json
{"type":"message_start","timestamp":"..."}
{"type":"text_delta","delta":"Hello"}
{"type":"text_delta","delta":" world"}
{"type":"toolcall_start","name":"read","id":"..."}
{"type":"toolcall_delta","delta":"..."}
{"type":"toolcall_end"}
{"type":"message_end","stopReason":"end_turn"}
```

## 和 Print 的区别

```mermaid
flowchart LR
  subgraph Print
    P1[输入] --> P2[纯文本输出] --> P3[退出]
  end
  subgraph JSON
    J1[输入] --> J2[结构化事件流] --> J3[退出]
  end
```

Print 给人看，JSON 给程序消费。

## 和 RPC 的区别

| | JSON | RPC |
|--|------|-----|
| 方向 | 单向（Pi→stdout） | 双向 |
| 输入 | 命令行参数 | stdin JSON |
| 用途 | 监控/记录 | 完整控制 |

## 事件类型

```mermaid
flowchart LR
  A[message_start] --> B[text_delta...]
  B --> C[text_end]
  C --> D[thinking_delta...]
  D --> E[toolcall_start/delta/end]
  E --> F[message_end]
```

## 适用场景

- 搭建 dashboard 实时显示 Pi 状态
- 记录会话日志用于分析
- 接入监控系统

## 代码示例

```bash
pi --mode json -p "跑测试"
```

```typescript
// Source: packages/coding-agent/src/modes/json-event.ts
// JSON 事件流入口
```

## 实践项

1. [Pi 官方文档](https://pi.dev/docs/latest) — 官方 JSON 模式说明。判断标准：事件类型完整列表。
2. [Pi SDK 指南](https://thomas-wiegold.com/blog/pi-coding-agent/) — JSON vs SDK 选择。判断标准：何时用哪种。
3. [Pi 扩展指南](https://www.aibuilderclub.com/blog/pi-agent-extensions-guide) — 事件流的扩展拦截。判断标准：扩展如何影响事件。

## 参考资料

- 源码: `packages/coding-agent/src/modes/json-event.ts`
