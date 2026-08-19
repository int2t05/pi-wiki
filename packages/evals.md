---
title: pi-evals
description: 评测框架
order: 10
---

# pi-evals

~1.3K LOC（私有包）。Pi 自己的评测框架，测 agent 能力。

## 职责

```mermaid
flowchart LR
  A[测试用例] --> B[evals 框架]
  B --> C[跑 Pi]
  C --> D[评分]
  D --> E[回归检测]
```

## 模块

| 文件 | 作用 |
|------|------|
| `src/extensions.eval.ts` | 扩展系统评测 |
| `src/smoke.eval.ts` | 冒烟测试 |
| `src/pi-harness.ts` | 评测用 harness |

## 评测类型

| 类型 | 测什么 |
|------|--------|
| `extensions` | 扩展加载、事件、工具注册 |
| `smoke` | 基础流程：发消息→收回复 |

## vitest-evals

基于 `vitest-evals` 报告器，输出评测报告。

## 为什么私有

```jsonc
// Source: packages/evals/package.json
{
  "private": true
}
```

evals 是内部工具，不发布到 npm。仓库里跑 `npm run eval` 用。

## 依赖

- `@earendil-works/pi-ai`
- `@earendil-works/pi-coding-agent`
- `vitest-evals`

## 代码示例

```bash
# Source: package.json（根）
# npm run eval --workspace=@earendil-works/pi-evals --
```

## 实践项

1. [Pi 评测 README](https://github.com/earendil-works/pi/blob/main/packages/evals/README.md) — 官方评测框架说明。判断标准：评测覆盖范围。
2. [vitest-evals](https://github.com/anthropics/vitest-evals) — 评测报告器。判断标准：评测输出格式。
3. [Pi 官方文档](https://pi.dev/docs/latest) — 官方对评测的说明。判断标准：评测和测试的关系。

## 参考资料

- 源码: `packages/evals/src/`
- 源码: `packages/evals/README.md`
