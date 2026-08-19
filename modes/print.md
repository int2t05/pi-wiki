---
title: Print Mode
description: 非交互——单次 prompt 打印回复后退出
order: 2
---

# Print Mode

`pi -p` 一次性模式。适合脚本和 CI/CD。

## 用法

```bash
pi -p "总结这个仓库"
cat README.md | pi -p "总结这段文本"
pi -p @screenshot.png "图里有什么"
```

```mermaid
flowchart LR
  A[pi -p "query"] --> B[发模型]
  B --> C[收回复]
  C --> D[打印到 stdout]
  D --> E[退出]
```

## 适用场景

| 场景 | 例子 |
|------|------|
| CI/CD | `pi -p "检查这个 PR 的代码风格"` |
| 脚本 | `pi -p "生成 commit message" \| git commit -F -` |
| 管道 | `cat log.txt \| pi -p "找错误"` |
| 批量 | `for f in *.md; do pi -p "审查 $f"; done` |

## 和 Interactive 的区别

```mermaid
flowchart LR
  subgraph Interactive
    I1[流式显示] --> I2[可 steering] --> I3[可 /tree] --> I4[持久会话]
  end
  subgraph Print
    P1[一次性] --> P2[打印后退出] --> P3[无交互]
  end
```

Print 模式没有 TUI、不能 steering、不持久会话。

## 文件引用

```bash
pi -p @README.md @src/index.ts "对比这两个"
```

## 代码示例

```typescript
// Source: packages/coding-agent/src/modes/print-mode.ts
// print 模式入口
```

## 实践项

1. [Pi 官方文档](https://pi.dev/docs/latest) — 官方 print 模式说明。判断标准：print 的边界。
2. [Pi 实战](https://freshbrewed.science/2026/03/26/piagent.html) — Fresh Brewed 用 print 模式跑脚本。判断标准：实际脚本化用法。
3. [Pi SDK 指南](https://thomas-wiegold.com/blog/pi-coding-agent/) — print vs SDK 的选择。判断标准：何时用哪种。

## 参考资料

- 源码: `packages/coding-agent/src/modes/print-mode.ts`
