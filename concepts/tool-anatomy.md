---
title: Tool Anatomy
description: 工具解剖——schema、description、execute、render
order: 9
---

# Tool Anatomy

一个工具由 5 部分组成。<Term name="ExtensionAPI" /> 的 `registerTool` 接收完整定义。

## 工具结构

```mermaid
flowchart LR
  A[ToolDefinition] --> B[name + label]
  A --> C[description]
  A --> D[parameters<br/>TypeBox schema]
  A --> E[execute]
  A --> F[renderCall / renderResult<br/>可选]
```

## ToolDefinition

```typescript
// Source: packages/coding-agent/src/core/extensions/types.ts:449-498
export interface ToolDefinition<TParams, TDetails, TState> {
  name: string;
  label: string;
  description: string;              // 给模型看
  promptSnippet?: string;           // 系统提示里的工具一句话
  promptGuidelines?: string[];      // 额外规则
  parameters: TParams;              // TypeBox schema
  constrainedSampling?: false | Config;
  renderShell?: "default" | "self";
  prepareArguments?: (args) => args;  // 归一化模型输出
  executionMode?: "parallel" | "sequential";
  execute(
    toolCallId: string,
    params: Static<TParams>,
    signal: AbortSignal | undefined,
    onUpdate: AgentToolUpdateCallback<TDetails> | undefined,
    ctx: ExtensionContext
  ): Promise<AgentToolResult<TDetails>>;
  renderCall?: (args, theme, ctx) => Component;
  renderResult?: (result, options, theme, ctx) => Component;
}
```

## parameters 用 TypeBox

```typescript
import { Type } from "@sinclair/typebox";

const myToolParams = Type.Object({
  path: Type.String({ description: "文件路径" }),
  content: Type.String({ description: "文件内容" })
});
```

<Term name="TypeBox" /> 生成 JSON Schema 给模型看，同时给 TypeScript 编译期类型推断。

## execute 返回

```mermaid
flowchart LR
  A[execute] --> B["content<br/>发给 LLM"]
  A --> C["details<br/>给 UI/日志"]
  A --> D[usage?]
  A --> E[terminate?]
```

```typescript
// Source: types.ts:361-382
interface AgentToolResult<T> {
  content: (TextContent | ImageContent)[];  // 模型看到
  details: T;                                // UI 看到的
  usage?: Usage;
  addedToolNames?: string[];
  terminate?: boolean;  // 全批次 true 才停
}
```

## renderCall / renderResult

可选的 TUI 渲染函数。不提供则用默认渲染。

```typescript
renderCall: (args, theme, ctx) => {
  // 自定义工具调用显示
  return { type: "text", text: `🔧 ${args.path}` };
}
```

## prepareArguments

模型输出不总是规范的——`prepareArguments` 归一化：

```typescript
// Source: edit.ts:116-147
prepareArguments: (args) => {
  // 模型可能把 edits 发成 JSON 字符串
  if (typeof args.edits === "string") {
    args.edits = JSON.parse(args.edits);
  }
  return args;
}
```

## 代码示例

```typescript
// 完整自定义工具
pi.registerTool({
  name: "lint",
  label: "lint",
  description: "跑 linter 并返回结果",
  parameters: Type.Object({
    fix: Type.Optional(Type.Boolean())
  }),
  async execute(id, params, signal, onUpdate, ctx) {
    const result = await ctx.exec(["npm", "run", "lint", params.fix ? "--fix" : ""]);
    return {
      content: [{ type: "text", text: result.stdout }],
      details: { exitCode: result.code }
    };
  }
});
```

## 实践项

1. [Pi 扩展指南](https://www.aibuilderclub.com/blog/pi-agent-extensions-guide) — 自定义工具完整示例。判断标准：工具设计的最佳实践。
2. [TypeBox 文档](https://github.com/sinclairzx/typebox) — TypeBox schema 语法。判断标准：参数定义方式。
3. [Pi 官方扩展文档](https://pi.dev/docs/latest) — 官方 registerTool 参考。判断标准：完整接口。

## 参考资料

- 源码: `packages/coding-agent/src/core/extensions/types.ts:449-498`
- 源码: `packages/coding-agent/src/core/tools/tool-definition-wrapper.ts`
