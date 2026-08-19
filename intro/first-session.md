---
title: First Session
description: 从发消息到看 diff 到跑命令的完整 walkthrough
order: 6
---

# First Session

跟着做一遍，把 Pi 的核心交互全过一次。

## 准备

```bash
mkdir /d/hello-pi && cd /d/hello-pi
git init
echo "# Hello Pi" > README.md
echo "console.log('hello')" > index.js
pi
```

## Step 1：读文件

发消息：

```text
总结这个仓库，告诉我怎么跑。
```

```mermaid
sequenceDiagram
  You->>Pi: 总结仓库
  Pi->>Pi: tool_call(read README.md)
  Pi->>Pi: tool_call(read index.js)
  Pi-->>You: "这是一个 Node 项目，跑 node index.js"
```

观察 startup header 显示加载的文件。观察工具调用实时展开。

## Step 2：改文件

```text
在 README 顶部加一段项目简介。
```

Pi 调 `edit` 工具。你会看到 diff 视图——绿色是新增。

```mermaid
flowchart LR
  A[edit 工具] --> B[精确 indexOf 匹配 oldText]
  B --> C{唯一?}
  C -->|是| D[替换]
  C -->|否| E[模糊匹配 NFKC]
  E --> D
  D --> F[返回 diff]
```

## Step 3：跑命令

```text
跑一下 node index.js，告诉我输出。
```

Pi 调 `bash` 工具跑 `node index.js`。输出实时流式显示。

## Step 4：切模型

按 `Ctrl+L` 打开模型选择器。换一个模型，会话不丢。

```mermaid
flowchart LR
  A[会话中] --> B[Ctrl+L]
  B --> C[选新模型]
  C --> D[继续对话<br/>context 保留]
```

## Step 5：试 steering

Pi 工作时（正在跑 bash），打一句纠正：

```text
等等，先别改那个文件，我想先看看测试。
```

按 `Enter` 发送——这是 **steering 消息**，当前工具跑完后立即送达，打断后续排队工具。

## Step 6：用 /tree

```text
/tree
```

打开会话树。跳回某个历史点，发不同内容，产生分支。

```mermaid
flowchart TB
  A[消息1] --> B[消息2]
  B --> C[分支A]
  B --> D[分支B]
  C --> E[当前在这里]
  D --> F[另一条路]
```

## Step 7：压缩

```text
/compact
```

手动压缩 context。观察 footer 的 `ctx` 下降。

## Step 8：退出与恢复

```text
Ctrl+C 两次    # 退出
```

```bash
pi -c           # 恢复最近会话
pi -r           # 浏览历史
```

## 完整流程

```mermaid
flowchart TB
  START[pi 启动] --> SEND[发消息]
  SEND --> TOOL[观察工具调用]
  TOOL --> EDIT[看 diff]
  EDIT --> BASH[看命令输出]
  BASH --> MODEL[Ctrl+L 切模型]
  MODEL --> STEER[Enter steering]
  STEER --> TREE[/tree 分支]
  TREE --> COMPACT[/compact]
  COMPACT --> QUIT[Ctrl+C 退出]
  QUIT --> RESUME[pi -c 恢复]
```

## 实践项

1. [Pi Crash Course](https://www.youtube.com/watch?v=N30XGyPrr6I) — Alejandro AO 的视频 walkthrough。判断标准：TUI 交互的完整视觉化流程。
2. [Pi 上手教程](https://alejandro-ao.com/pi-agent-overview/) — 含每步截图。判断标准：第一次会话的正确预期。
3. [Pi 实战](https://freshbrewed.science/2026/03/26/piagent.html) — Fresh Brewed 用 Pi + Gemini 建 Pomodoro app。判断标准：从零到完整应用的真实流程。

## 参考资料

- 源码: `packages/coding-agent/src/modes/interactive/interactive-mode.ts`
- [Pi 官方 Quickstart](https://pi.dev/docs/latest)
