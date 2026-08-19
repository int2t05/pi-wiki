---
title: Message Renderers
description: 自定义消息渲染、markdown 变换
order: 8
---

# Message Renderers

扩展可以自定义消息和条目的渲染。

## 三种渲染注册

```mermaid
flowchart LR
  A[渲染注册] --> B["registerMessageRenderer<br/>自定义消息类型"]
  A --> C["registerMarkdownTransformer<br/>改 markdown 处理"]
  A --> D["registerEntryRenderer<br/>自定义条目类型"]
```

## registerMessageRenderer

给自定义消息类型加渲染：

```typescript
pi.registerMessageRenderer("my-custom", {
  render(message, theme, ctx) {
    return { type: "text", text: `🔧 ${message.content}` };
  }
});
```

## registerMarkdownTransformer

改 markdown 处理管道：

```typescript
pi.registerMarkdownTransformer((markdown, ctx) => {
  // 把所有链接改成可点击
  return markdown.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, text, url) => {
    return `[${text}](${url})`;
  });
});
```

## registerEntryRenderer

自定义 <Term name="Session Entry" /> 类型的渲染：

```typescript
pi.registerEntryRenderer("my-custom-entry", {
  render(entry, theme, ctx) {
    return { type: "text", text: `📋 ${entry.label}` };
  }
});
```

## 用途

- 高亮特定关键词
- 自定义 diff 显示
- 加状态指示器
- 改工具调用展开样式

## 代码示例

```typescript
// Source: packages/coding-agent/src/core/extensions/types.ts
registerMessageRenderer<T>(customType: string, renderer: MessageRenderer<T>): void;
registerMarkdownTransformer(transformer: MarkdownTransformer): void;
registerEntryRenderer<T>(customType: string, renderer: EntryRenderer<T>): void;
```

## 实践项

1. [Pi 官方扩展文档](https://pi.dev/docs/latest) — 官方渲染器说明。判断标准：渲染时机。
2. [Pi 扩展指南](https://www.aibuilderclub.com/blog/pi-agent-extensions-guide) — 渲染能力分析。判断标准：能改什么不能改什么。
3. [Pi TUI 文档](https://github.com/earendil-works/pi/blob/main/tui-plan.md) — TUI 渲染架构。判断标准：差分渲染如何配合自定义。

## 参考资料

- 源码: `packages/coding-agent/src/core/extensions/types.ts`
- 源码: `packages/coding-agent/src/modes/interactive/components/`
