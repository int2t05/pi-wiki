---
title: CLI Reference
description: pi 命令完整参数参考
order: 1
---

# CLI Reference

`pi` 命令的完整参数。`pi --help` 查最新版。

## 基本用法

```bash
pi [options] [@files...] [messages...]
```

## 模式选择

| Flag | 作用 |
|------|------|
| (默认) | Interactive 交互模式 |
| `-p`, `--print` | Print 模式，打印回复后退出 |
| `--mode json` | JSON 事件流输出 |
| `--mode rpc` | RPC 模式（stdin/stdout JSONL） |

```mermaid
flowchart LR
  A[pi] --> B{有 -p?}
  B -->|是| C[Print 模式]
  B -->|否| D{有 --mode?}
  D -->|json| E[JSON 事件流]
  D -->|rpc| F[RPC 模式]
  D -->|无| G[Interactive TUI]
```

## 会话管理

| Flag | 作用 |
|------|------|
| `-c`, `--continue` | 继续最近会话 |
| `-r` | 浏览历史会话列表 |
| `--name <名字>` | 启动时设会话显示名 |
| `--session <path\|id>` | 打开指定会话 |
| `--fork` | 从历史分叉 |

## 工具与扩展

| Flag | 作用 |
|------|------|
| `--tools <list>` | 指定内置工具集，逗号分隔 |
| `-e <path>` | 加载扩展 |
| `-l` | 项目级加载（用 `.pi/` 而非 `~/.pi/`） |

```bash
# 只读模式
pi --tools read,grep,find,ls

# 加载自定义扩展
pi -e ./my-extension.ts

# 项目级配置
pi -l
```

## 文件引用

```bash
# @ 引用文件
pi @README.md "总结这个文件"
pi @src/app.ts @src/app.test.ts "对比这两个"
```

## Print 模式

```bash
# 一次性 prompt
pi -p "总结这个仓库"

# 管道输入
cat README.md | pi -p "总结这段文本"

# 图片
pi -p @screenshot.png "图里有什么"
```

## 代码示例

```bash
# Source: packages/coding-agent/src/cli/args.ts
# 完整参数解析逻辑

# 典型组合
pi -c --name "fix-bug-123"     # 恢复会话并命名
pi --tools read,bash -p "检查测试"  # 只读+print
pi -e ./debug.ts @src/index.ts "调试这个文件"
```

## 包管理

| 命令 | 作用 |
|------|------|
| `pi install npm:<name>` | 从 npm 装包 |
| `pi install git:github.com/u/r` | 从 git 装包 |
| `pi list` | 列已装包 |
| `pi uninstall <name>` | 卸载 |
| `pi update` | 更新 Pi + 包 |
| `pi update --models` | 刷新 provider 模型目录 |

## 实践项

1. [Pi 官方 CLI 文档](https://pi.dev/docs/latest) — 官方 CLI 参考。判断标准：所有 flag 的官方语义。
2. [Pi 快速上手](https://deepakness.com/blog/pi-agent-setup/) — DeepakNess 的实际 CLI 用法演示。判断标准：日常工作流怎么组合 flag。
3. [Pi 实战测试](https://freshbrewed.science/2026/03/26/piagent.html) — Fresh Brewed 在多平台多模型上测 Pi CLI。判断标准：不同环境下 CLI 的行为差异。

## 参考资料

- 源码: `packages/coding-agent/src/cli/args.ts`（参数解析）
- 源码: `packages/coding-agent/src/cli.ts`（CLI 入口）
- 源码: `packages/coding-agent/src/package-manager-cli.ts`（包管理）
