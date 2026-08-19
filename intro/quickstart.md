---
title: Quickstart
description: 15 分钟装好 Pi、认证、跑通第一次会话
order: 3
---

# Quickstart

15 分钟从零到第一次和 Pi 对话。

## 前置

```mermaid
flowchart LR
  A[Node 22+] --> B[Pi 安装]
  B --> C[认证 provider]
  C --> D[第一次会话]
```

| 依赖 | 版本 | 检查 |
|------|------|------|
| Node.js | ≥ 22.19.0 | `node --version` |
| npm | 随 Node | `npm --version` |
| 终端 | 真彩支持 | Windows Terminal 推荐 |

## 安装

```bash
npm install -g --ignore-scripts @earendil-works/pi-coding-agent
```

`--ignore-scripts` 关闭依赖生命周期脚本（Pi 不需要）。

验证：

```bash
pi --version
```

## 认证

两种方式，选一种。

### 方式 A：订阅 OAuth（零额外开销）

```bash
pi
```

进 TUI 后：

```text
/login
```

选 provider（Claude Pro/Max、ChatGPT Plus、GitHub Copilot 等），浏览器走 OAuth。

### 方式 B：API key

```bash
# Git Bash
export ANTHROPIC_API_KEY=sk-ant-...
pi

# PowerShell
$env:ANTHROPIC_API_KEY = "sk-ant-..."
pi
```

## 第一次会话

```bash
cd /d/my-project
pi
```

发一句话：

```text
总结这个仓库，告诉我怎么跑测试。
```

```mermaid
sequenceDiagram
  participant U as 你
  participant P as Pi
  participant M as 模型
  participant F as 文件系统

  U->>P: "总结仓库"
  P->>M: 流式请求
  M->>P: tool_call(read README)
  P->>F: read README.md
  F-->>P: 文件内容
  P->>M: 内容
  M-->>P: 总结文本
  P->>U: 显示结果
```

## 必做三件事

### 1. 建全局 AGENTS.md

```bash
mkdir -p ~/.pi/agent
echo "# 全局规则" > ~/.pi/agent/AGENTS.md
```

Pi 启动时自动加载。

### 2. 设 scoped models

```text
/scoped-models
```

勾选 3-5 个常用模型，之后 `Ctrl+P` 一键切。

### 3. 跑 /hotkeys

```text
/hotkeys
```

过一遍所有快捷键。

## 代码示例

```bash
# 恢复上次会话
pi -c

# 浏览历史
pi -r

# 一次性 prompt
pi -p "总结这个仓库"

# 引用文件
pi @README.md "总结这个"
```

## 实践项

1. [Pi 官方 Quickstart](https://pi.dev/docs/latest) — 官方上手指南。判断标准：本指南和官方的差异。
2. [Pi 实战教程](https://deepakness.com/blog/pi-agent-setup/) — DeepakNess 的完整安装到使用流程。判断标准：实际工作流的最佳实践。
3. [Pi Crash Course 视频](https://www.youtube.com/watch?v=N30XGyPrr6I) — Alejandro AO 的视频教程。判断标准：TUI 交互的视觉化理解。

## 参考资料

- 源码: `packages/coding-agent/src/cli.ts`（CLI 入口）
- [pi.dev 安装指南](https://pi.dev/docs/latest)
