---
title: tmux
description: tmux 集成——会话持久化、多窗口
order: 3
---

# tmux

Pi 和 tmux 配合用——会话持久化、多窗口、后台 bash。

## 为什么用 tmux

```mermaid
flowchart LR
  A[Pi + tmux] --> B[会话持久化<br/>SSH 断开不丢]
  A --> C[多窗口<br/>一个 Pi 一个窗口]
  A --> D[后台 bash<br/>tmux 跑长命令]
  A --> E[子 agent<br/>tmux 分离 Pi 实例]
```

## 后台 bash

Pi 默认没有后台 bash——用 tmux 跑：

```bash
# 在 Pi 里
!tmux new -d -s mytask 'npm run build'
# 后台跑，不影响 Pi
!tmux capture-pane -t mytask -p
# 查看输出
```

## 子 agent

<Term name="Fork" /> 子 agent 通过 tmux 分离 Pi 实例：

```mermaid
flowchart LR
  A[主 Pi] --> B[tmux 新窗口]
  B --> C[子 Pi 实例]
  C --> D[独立 context]
  C --> E[可不同模型]
```

## 会话持久化

```bash
# SSH 到远程
ssh server
tmux new -s pi-session
pi
# 断开 SSH：Ctrl+B D
# 重连
ssh server
tmux attach -t pi-session
# Pi 还在
```

## 代码示例

```bash
# Source: packages/coding-agent/docs/tmux.md
# 官方 tmux 集成说明
```

## 实践项

1. [Pi 官方 tmux 文档](https://pi.dev/docs/latest) — 官方 tmux 说明。判断标准：集成方式。
2. [tmux 官方文档](https://github.com/tmux/tmux/wiki) — tmux 完整文档。判断标准：tmux 基础操作。
3. [Pi 扩展指南](https://www.aibuilderclub.com/blog/pi-agent-extensions-guide) — 子 agent via tmux。判断标准：实际多 agent 用法。

## 参考资料

- 源码: `packages/coding-agent/docs/tmux.md`
- [tmux 官网](https://github.com/tmux/tmux)
