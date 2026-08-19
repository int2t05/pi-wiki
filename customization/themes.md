---
title: Themes
description: TypeBox 校验、45 fg+8 bg、热重载
order: 5
---

# Themes

Pi 的主题系统——51 个颜色 token，<Term name="Hot-Reload" /> 改完立即生效。

## JSON 结构

```json
{
  "name": "my-theme",
  "vars": { "primary": "#ff0000" },
  "colors": {
    "accent": "#89b4fa",
    "border": "#45475a",
    "text": "#cdd6f4",
    "mdCode": "#fab387",
    "syntaxKeyword": "#cba6f7",
    "thinkingMedium": "#f9e2af",
    "bashMode": "#f38ba8"
  },
  "export": {
    "pageBg": "#1e1e2e"
  }
}
```

## 颜色 token 分类

```mermaid
flowchart LR
  A[51 tokens] --> B["45 前景色<br/>fg"]
  A --> C["8 背景色<br/>bg"]
  A --> D["6 思考级别边框"]
  A --> E["1 bash 模式"]
```

| 分类 | 数量 | 例子 |
|------|------|------|
| 核心 UI | 11 | accent, border, text, success, error... |
| 背景 | 11 | selectedBg, userMessageBg, toolPendingBg... |
| Markdown | 10 | mdHeading, mdLink, mdCode, mdQuote... |
| Diff | 3 | toolDiffAdded, toolDiffRemoved, toolDiffContext |
| 语法高亮 | 9 | syntaxComment, syntaxKeyword, syntaxFunction... |
| 思考级别 | 6 | thinkingOff/Minimal/Low/Medium/High/Xhigh |
| Bash 模式 | 1 | bashMode |

## 颜色值格式

- hex：`#ff0000`
- 256 色索引：整数 0-255
- 变量引用：`primary`（从 `vars` 解析）
- 空字符串：`""` = 终端默认

## <Term name="Hot-Reload" />

```mermaid
flowchart LR
  A[编辑 theme.json] --> B[fs.watch 检测]
  B --> C["100ms 防抖"]
  C --> D[重新加载]
  D --> E[更新全局主题]
  E --> F[UI 重绘]
```

不用重启 Pi。只监听自定义主题（非内置 dark/light）。

## Auto-Theme

```mermaid
flowchart LR
  A[终端背景色查询] --> B{OSC 11}
  B -->|支持| C[查到深色] --> D[用 dark 主题]
  B -->|不支持| E{COLORFGBG}
  E -->|有| F[解析色码]
  E -->|无| G[默认]
```

<Term name="OSC 11" /> 询问终端背景色，<Term name="COLORFGBG" /> 是备用环境变量。

## 代码示例

```typescript
// Source: packages/coding-agent/src/modes/interactive/theme/theme.ts:927-998
function startThemeWatcher() {
  fs.watch(themesDir, (event, file) => {
    scheduleReload();  // 100ms 防抖
  });
}

// Source: theme.ts:31-106
// TypeBox schema 校验
```

## 实践项

1. [Pi 官方主题文档](https://pi.dev/docs/latest) — 官方主题说明。判断标准：完整 token 列表。
2. [Pi Crash Course](https://www.youtube.com/watch?v=N30XGyPrr6I) — 视频展示热重载。判断标准：实际体验。
3. [Pi 上手教程](https://alejandro-ao.com/pi-agent-overview/) — 主题定制演示。判断标准：自定义写法。

## 参考资料

- 源码: `packages/coding-agent/src/modes/interactive/theme/theme.ts`
- 源码: `packages/coding-agent/src/core/theme-controller.ts`
