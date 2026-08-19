---
title: Terminal Setup
description: 终端配置——OSC 11、字体、颜色
order: 5
---

# Terminal Setup

Pi 的 TUI 依赖终端能力——配好了体验好很多。

## 终端选择

```mermaid
flowchart LR
  A[终端] --> B["Windows Terminal<br/>Win 推荐"]
  A --> C["iTerm2<br/>macOS 推荐"]
  A --> D["Alacritty/Kitty<br/>跨平台"]
  A --> E["GNOME Terminal<br/>Linux"]
```

## 字体

需要支持：
- Unicode box-drawing（边框）
- True color（24-bit）
- CJK 字符宽度

推荐：
- Cascadia Code（Windows）
- JetBrains Mono（跨平台）
- Fira Code（跨平台）
- Source Code Pro（fallback）

## 颜色

### True Color

Pi 默认用 true color（`#rrggbb`）。终端不支持时回退 256 色。

```typescript
// Source: packages/coding-agent/src/modes/interactive/theme/theme.ts
getColorMode(): "truecolor" | "256color"
```

### Auto-Theme

```mermaid
flowchart LR
  A[主题自动切换] --> B{查询终端背景}
  B --> C["OSC 11<br/>转义序列"]
  C --> D{支持?}
  D -->|是| E[深色 → dark 主题]
  D -->|否| F["COLORFGBG<br/>环境变量"]
  F --> G[解析色码]
```

<Term name="OSC 11" /> 询问终端背景色。<Term name="COLORFGBG" /> 是备用。

## 终端配置示例

### Windows Terminal

```json
{
  "profiles": {
    "defaults": {
      "fontFace": "Cascadia Code",
      "fontSize": 12,
      "padding": "8, 8, 8, 8"
    }
  }
}
```

### iTerm2

- Preferences → Profiles → Text → Font: JetBrains Mono
- Terminal → Report Terminal Type: xterm-256color

## 性能

Pi 用差分渲染——只画变化部分。但终端滚回缓冲区大时可能慢。建议：

- 滚回缓冲区：10000 行
- 关闭终端的 GPU 加速如果闪烁

## 代码示例

```bash
# 测试 true color 支持
echo -e "\033[38;2;255;100;0mTRUE COLOR TEST\033[0m"

# 测试 OSC 11
echo -e "\033]11;?\033\\"
```

## 实践项

1. [Pi 官方终端文档](https://pi.dev/docs/latest) — 官方终端配置。判断标准：已知限制。
2. [Windows Terminal 文档](https://learn.microsoft.com/en-us/windows/terminal/) — WT 特性。判断标准：真彩和字体配置。
3. [True Color 标准](https://gist.github.com/XVilka/8346728) — 终端真彩支持列表。判断标准：你的终端是否支持。

## 参考资料

- 源码: `packages/coding-agent/docs/terminal-setup.md`
- 源码: `packages/tui/src/terminal.ts`
- 源码: `packages/tui/src/terminal-colors.ts`
