---
title: Extension Index
description: 60+ 扩展示例索引
order: 8
---

# Extension Index

Pi 包生态的扩展索引。按类别浏览。

## 官方示例

| 扩展 | 路径 | 展示 |
|------|------|------|
| plan-mode | `examples/extensions/plan-mode/` | 工具限制+问卷+状态+widget |
| subagent | `examples/extensions/subagent/` | 多 agent 编排 |
| doom-overlay | `examples/extensions/doom-overlay/` | 35 FPS TUI 游戏 |
| custom-provider-anthropic | `examples/extensions/custom-provider-anthropic/` | 自定义 provider |
| custom-provider-gitlab-duo | `examples/extensions/custom-provider-gitlab-duo/` | GitLab Duo |
| sandbox | `examples/extensions/sandbox/` | 沙箱 |
| gondolin | `examples/extensions/gondolin/` | Gondolin 容器 |
| with-deps | `examples/extensions/with-deps/` | 带外部依赖 |

## 社区必装

```mermaid
flowchart LR
  A["社区包"] --> B["pi-mcp-adapter<br/>MCP 支持"]
  A --> C["pi-subagents<br/>子 agent"]
  A --> D["pi-web-access<br/>Web 搜索"]
  A --> E["pi-vision-handoff<br/>视觉"]
  A --> F["pi-observational-memory<br/>激进压缩"]
  A --> G["pi-memory<br/>跨会话记忆"]
```

| 包 | 作用 | 安装 |
|----|------|------|
| `pi-mcp-adapter` | <Term name="MCP" /> 支持 | `pi install npm:pi-mcp-adapter` |
| `pi-subagents` | 子 agent 委派 | `pi install npm:pi-subagents` |
| `pi-web-access` | Web 搜索/抓取 | `pi install npm:pi-web-access` |
| `pi-vision-handoff` | 视觉给非视觉模型 | `pi install npm:pi-vision-handoff` |
| `pi-observational-memory` | 激进压缩 | `pi install npm:pi-observational-memory` |
| `pi-memory` | 跨会话记忆 | `pi install npm:pi-memory` |
| `oh-my-pi` | 多 agent 编排 | `pi install npm:oh-my-pi` |
| `@quintinshaw/pi-dynamic-workflows` | 动态工作流 | `pi install npm:@quintinshaw/pi-dynamic-workflows` |
| `pi-agent-browser-native` | 浏览器自动化 | `pi install npm:pi-agent-browser-native` |
| `@hypabolic/pi-hypa` | 噪音过滤 | `pi install npm:@hypabolic/pi-hypa` |

## 按能力分类

### 补 Claude Code 能力

| 能力 | CC 内置 | Pi 装什么 |
|------|---------|----------|
| MCP | ✓ | `pi-mcp-adapter` |
| 子 agent | ✓ | `pi-subagents` |
| WebSearch | ✓ | `pi-web-access` |
| 权限闸 | ✓ | 自写扩展或 `pi-agent-studio` |
| Plan mode | ✓ | `plan-mode` 示例或 `@quintinshaw/pi-dynamic-workflows` |
| Todo | ✓ | TODO.md 或 `pi-agent-studio` |
| Memory | ✓ | `pi-memory` |

### 增强

| 包 | 增强 |
|----|------|
| `pi-vision-handoff` | 非视觉模型看图 |
| `pi-observational-memory` | 激进压缩省 token |
| `oh-my-pi` | 多 agent 编排 |
| `pi-agent-browser-native` | 浏览器操作 |
| `@hypabolic/pi-hypa` | 噪音过滤 |

## 发现更多

- [pi.dev/packages](https://pi.dev/packages) — 官方包目录
- [awesome-pi.site](https://awesome-pi.site/extensions/) — 社区精选
- [piext.tech](https://piext.tech) — 社区市场
- [LazyPi](https://lazypi.org) — 一键装精选包

## 代码示例

```bash
# 一键装核心三件套
pi install npm:pi-mcp-adapter
pi install npm:pi-subagents
pi install npm:pi-web-access

# 列已装
pi list
```

## 实践项

1. [Pi 包目录](https://pi.dev/packages) — 官方包目录。判断标准：完整生态。
2. [Pi 扩展指南](https://www.aibuilderclub.com/blog/pi-agent-extensions-guide) — 必装包分析。判断标准：选型依据。
3. [LazyPi](https://lazypi.org) — 一键装精选包。判断标准：快速起步。

## 参考资料

- 源码: `packages/coding-agent/examples/extensions/`
- [pi.dev/packages](https://pi.dev/packages)
- [awesome-pi.site](https://awesome-pi.site/extensions/)
