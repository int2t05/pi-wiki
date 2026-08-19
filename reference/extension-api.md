---
title: Extension API Reference
description: ExtensionAPI 完整方法签名
order: 10
---

# Extension API Reference

<Term name="ExtensionAPI" /> 完整接口——所有注册方法和动作方法。

## 注册方法

### registerTool

```typescript
registerTool<TParams extends TSchema, TDetails, TState>(
  tool: ToolDefinition<TParams, TDetails, TState>
): void;
```

### registerCommand

```typescript
registerCommand(
  name: string,
  options: Omit<RegisteredCommand, "name" | "sourceInfo">
): void;
```

### registerShortcut

```typescript
registerShortcut(
  shortcut: KeyId,
  options: {
    description?: string;
    handler: (ctx: ExtensionContext) => Promise<void> | void;
  }
): void;
```

### registerFlag

```typescript
registerFlag(
  name: string,
  options: {
    description?: string;
    type: "boolean";
    default?: boolean;
  } | {
    description?: string;
    type: "string";
    default?: string;
  }
): void;

getFlag(name: string): boolean | string | undefined;
```

### registerProvider

```typescript
registerProvider(provider: Provider): void;
registerProvider(name: string, config: ProviderConfig): void;
unregisterProvider(name: string): void;
```

### 渲染注册

```typescript
registerMessageRenderer<T>(
  customType: string,
  renderer: MessageRenderer<T>
): void;

registerMarkdownTransformer(
  transformer: MarkdownTransformer
): void;

registerEntryRenderer<T>(
  customType: string,
  renderer: EntryRenderer<T>
): void;
```

## 事件订阅（35 个）

```typescript
on(event: EventName, handler: ExtensionHandler): void;
```

完整事件列表见 [Events](/concepts/events)。

## 动作方法

```typescript
sendMessage(msg: string): void;
sendUserMessage(msg: string): void;
appendEntry(type: string, data: unknown): void;
setSessionName(name: string): void;
getSessionName(): string;
setLabel(id: string, label: string): void;
exec(args: string[]): Promise<ExecResult>;
getActiveTools(): string[];
getAllTools(): Tool[];
setActiveTools(tools: string[]): void;
getCommands(): RegisteredCommand[];
setModel(model: string): void;
getThinkingLevel(): ThinkingLevel;
setThinkingLevel(level: ThinkingLevel): void;
events: EventBus;
```

## ExtensionContext

```typescript
interface ExtensionContext {
  ui: ExtensionUIContext;
  mode: "tui" | "rpc" | "json" | "print";
  hasUI: boolean;
  cwd: string;
  sessionManager: SessionManager;
  modelRegistry: ModelRuntime;
  model: string;
  scopedModels: string[];
  thinkingLevel: ThinkingLevel;
  isIdle(): boolean;
  isProjectTrusted(): boolean;
  signal: AbortSignal;
  abort(): void;
  hasPendingMessages(): boolean;
  shutdown(): void;
  getContextUsage(): ContextUsage;
  compact(options?): Promise<void>;
  getSystemPrompt(): string;
}
```

## ExtensionCommandContext（扩展）

```typescript
interface ExtensionCommandContext extends ExtensionContext {
  getSystemPromptOptions(): SystemPromptOptions;
  waitForIdle(): Promise<void>;
  newSession(): Promise<void>;
  fork(): Promise<void>;
  navigateTree(): Promise<void>;
  switchSession(id: string): Promise<void>;
  reload(): Promise<void>;
}
```

## ExtensionUIContext

```typescript
interface ExtensionUIContext {
  select(options): Promise<string | null>;
  confirm(message): Promise<boolean>;
  input(message, default?): Promise<string | null>;
  notify(message, type?): void;
  onTerminalInput(handler): void;
  setStatus(key, value): void;
  setWorkingMessage(message): void;
  setWorkingVisible(visible): void;
  setWidget(key, lines): void;
  setFooter(key, value): void;
  setHeader(key, value): void;
  setTitle(title): void;
  custom(component, options?): void;  // overlay
  pasteToEditor(text): void;
  setEditorText(text): void;
  getEditorText(): string;
  theme: Theme;  // readonly
  getTheme(name?): Theme;
  setTheme(name | Theme): void;
  getAllThemes(): Theme[];
  // ...更多
}
```

## 代码示例

```typescript
// Source: packages/coding-agent/src/core/extensions/types.ts:1214-1460
// 完整 ExtensionAPI 接口
```

## 实践项

1. [Pi 官方扩展文档](https://pi.dev/docs/latest) — 官方 API 参考。判断标准：完整签名。
2. [Pi 扩展指南](https://www.aibuilderclub.com/blog/pi-agent-extensions-guide) — 实际用法。判断标准：每个方法的使用场景。
3. [Pi 示例扩展](https://github.com/earendil-works/pi/tree/main/packages/coding-agent/examples/extensions) — 官方示例。判断标准：真实代码。

## 参考资料

- 源码: `packages/coding-agent/src/core/extensions/types.ts`（全部类型）
- 源码: `packages/coding-agent/examples/extensions/`
