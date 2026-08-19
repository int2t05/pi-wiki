---
title: Settings
description: settings.json 配置项
order: 3
---

# Settings

文件：`~/.pi/agent/settings.json`

## 结构

```json
{
  "thinkingLevel": "medium",
  "theme": "dark",
  "messageDelivery": "streaming",
  "transport": "stdio",
  "enableInstallTelemetry": false
}
```

## 配置项

| 项 | 默认 | 作用 |
|----|------|------|
| `thinkingLevel` | `medium` | 默认思考级别 |
| `theme` | `dark` | 主题名或 `auto` |
| `messageDelivery` | `streaming` | 消息送达方式 |
| `transport` | `stdio` | 传输方式 |
| `enableInstallTelemetry` | `true` | 安装遥测 |

## 交互式配置

```text
/settings
```

打开设置菜单，可视化改。

## 主题设置

```json
{
  "theme": "dark"          // 内置
  "theme": "light"         // 内置
  "theme": "my-theme"      // 自定义
  "theme": "auto"          // 跟终端
  "theme": "light/dark"    // auto 的别名
}
```

## Compaction 设置

```json
{
  "compaction": {
    "enabled": true,
    "reserveTokens": 16384,
    "keepRecentTokens": 20000
  }
}
```

## 项目级

`.pi/settings.json` 覆盖用户级。

## 代码示例

```typescript
// Source: packages/coding-agent/src/core/settings-manager.ts
// SettingsManager 管理配置读写
```

## 实践项

1. [Pi 官方 settings 文档](https://pi.dev/docs/latest) — 官方配置项。判断标准：完整字段。
2. [Pi 上手教程](https://deepakness.com/blog/pi-agent-setup/) — 实际配置。判断标准：日常工作流。
3. [Pi 官方文档](https://pi.dev/docs/latest) — settings 和 AGENTS.md 的关系。判断标准：配置层次。

## 参考资料

- 源码: `packages/coding-agent/src/core/settings-manager.ts`
- 源码: `packages/coding-agent/docs/settings.md`
