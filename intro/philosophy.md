---
title: Philosophy
description: 极简内核、渐进式披露、可扩展、终端原生
order: 2
---

# Philosophy

Pi 的设计哲学一句话：**让 harness 适应你的工作流，而不是反过来。**

## 两个赌注

```mermaid
flowchart LR
  A[Pi 的赌注] --> B["1. 模型够强时<br/>脚手架越少越好"]
  A --> C["2. 用户要控制权<br/>不要被照顾"]
```

### 赌注一：极简 > 全包

Claude Code 的 bash 工具描述 ~10,600 字符，塞满 git 安全规则、破坏性操作警告。Pi 的 bash 描述 ~290 字符，只说"执行命令，输出会截断"。

Pi 信任模型能自己组合，不靠详细 schema 引导。这在 frontier 模型（Opus/GPT-5/Gemini Pro）上成立，在弱模型（7B 本地）上可能翻车。

### 赌注二：控制 > 照顾

```mermaid
flowchart LR
  subgraph "Claude Code 替你决定"
    A1[5 种权限模式]
    A2[deny-first]
    A3[自动 memory]
    A4[自动 sub-agent]
  end
  subgraph "Pi 交还给你"
    B1[YOLO 默认]
    B2[要闸自己加]
    B3[memory 自己建]
    B4[sub-agent 装包]
  end
```

代价：前期要自己搭脚手架。收益：你拥有对 <Term name="Agent Loop" /> 的完整控制权。

## 四条原则

### 1. <Term name="Progressive Disclosure" />

不在系统提示里塞所有能力。先列出 <Term name="Skill" /> 名字，模型需要时才读完整内容。

### 2. 终端原生

Pi 是 TUI 工具，不是 IDE 插件。所有交互在终端完成。这换来了跨平台一致性和脚本化能力。

### 3. 可扩展胜过可配置

Claude Code 的扩展是 config + shell hook。Pi 的扩展是 in-process TypeScript，能改 harness 本身。

### 4. 自我修改

```mermaid
flowchart LR
  A["你说：给我加个扩展"] --> B[Pi 用 write 工具写 .ts]
  B --> C[/reload 热重载]
  C --> D[新能力立即生效]
```

Pi 能修改自己的 harness——因为它是 TypeScript，模型生成 TypeScript，扩展是 in-process。

## 代码示例

```typescript
// Pi 的极简系统提示（~300-500 token）
// Source: packages/coding-agent/src/core/system-prompt.ts
// 对比 Claude Code 的 ~14,000 token
```

## 实践项

1. [哲学分歧分析](https://danieljohnmorris.com/writing/pi-vs-claude-code-coding-agent-landscape/) — Daniel John Morris 深度分析 Pi 和 CC 的哲学对立。判断标准：极简 vs 电池全包各自适合谁。
2. [Pi Agent 概览](https://alejandro-ao.com/pi-agent-overview/) — Alejandro AO 展示 Pi 的自我修改能力。判断标准：agent 改 harness 的元能力是否有实际价值。
3. [Pi vs Claude Code 对比](https://www.contextstudios.ai/comparisons/pi-agent-vs-claude-code) — 8 维度打分。判断标准：哲学选择在具体维度的得失。

## 参考资料

- 源码: `packages/coding-agent/src/core/system-prompt.ts`
- [pi.dev 官网](https://pi.dev)
