---
title: Windows
description: Windows 特殊处理——shell、路径、进程
order: 1
---

# Windows

Pi 在 Windows 上跑，几个地方和 Linux/macOS 不同。

## 关键差异

| 维度 | Linux/macOS | Windows |
|------|-------------|---------|
| 多行输入 | `Shift+Enter` | `Ctrl+Enter` |
| 粘贴图片 | `Ctrl+V` | `Alt+V` |
| 进程分离 | bash `detached: true` | 不分离 |
| tmux | 原生 | 需 WSL |
| 终端 | 任意 | 推荐 Windows Terminal |

## 进程

```mermaid
flowchart LR
  A[bash 工具] --> B{平台}
  B -->|非 Windows| C["detached: true<br/>子进程存活"]
  B -->|Windows| D["不分离<br/>windowsHide: true"]
```

```typescript
// Source: packages/coding-agent/src/core/tools/bash.ts:88-154
detached: process.platform !== "win32",
windowsHide: true,
```

## 路径

find 工具在 Windows 把 `/` 转成 `[/\\]`：

```typescript
// Source: packages/coding-agent/src/core/tools/find.ts:264-265
// Windows: / → [/\\]
```

Pi 接受反斜杠和正斜杠都行。

## 终端选择

```mermaid
flowchart LR
  A[Windows 终端] --> B["Windows Terminal<br/>推荐"]
  A --> C["Git Bash<br/>可用"]
  A --> D["PowerShell<br/>可用"]
  A --> E["cmd.exe<br/>不推荐"]
```

cmd.exe 不支持真彩和 Unicode 边框。

## 字体

推荐支持 Unicode box-drawing 的字体：
- Cascadia Code（Windows Terminal 默认）
- JetBrains Mono
- Consolas（fallback）

## tmux 依赖

```mermaid
flowchart LR
  A["要 tmux 功能<br/>（后台 bash、tmux 子 agent）"] --> B{平台}
  B -->|Windows 原生| C[不可用]
  B -->|WSL| D[可用]
```

日常交互式 TUI 不需要 tmux。

## WSL

```mermaid
flowchart LR
  A[项目在 WSL] --> B["VSCode Remote-WSL<br/>打开项目"]
  B --> C[在 WSL 里装 Pi]
  C --> D[正常用]
```

别在本地窗口把 `wsl.exe` 设为终端 profile。

## 代码示例

```bash
# Git Bash 里设环境变量
export ANTHROPIC_API_KEY=sk-ant-...
pi

# PowerShell
$env:ANTHROPIC_API_KEY = "sk-ant-..."
pi

# CMD
set ANTHROPIC_API_KEY=sk-ant-...
pi
```

## 实践项

1. [Pi 官方 Windows 文档](https://pi.dev/docs/latest) — 官方 Windows 说明。判断标准：已知限制。
2. [Pi 上手教程](https://deepakness.com/blog/pi-agent-setup/) — Windows 实际用法。判断标准：日常工作流。
3. [Windows Terminal 文档](https://learn.microsoft.com/en-us/windows/terminal/) — Windows Terminal 特性。判断标准：为什么推荐它。

## 参考资料

- 源码: `packages/coding-agent/docs/windows.md`
- 源码: `packages/coding-agent/src/core/tools/bash.ts`
- 源码: `packages/coding-agent/src/core/tools/find.ts`
