---
title: Custom Tool
description: 注册自定义工具完整示例
order: 5
---

# Custom Tool

给 Pi 加一个 `deploy` 工具——模型能调用它部署到生产。

## 完整示例

```typescript
// ~/.pi/agent/extensions/deploy-tool.ts
import { Type } from "@sinclair/typebox";

export default function (pi) {
  pi.registerTool({
    name: "deploy",
    label: "deploy",
    description: "部署当前项目到指定环境",
    promptSnippet: "deploy: 部署到 staging 或 prod",
    parameters: Type.Object({
      env: Type.String({
        enum: ["staging", "prod"],
        description: "目标环境"
      }),
      confirm: Type.Boolean({
        description: "确认部署"
      })
    }),
    executionMode: "sequential",  // 部署不能并行
    async execute(callId, params, signal, onUpdate, ctx) {
      if (!params.confirm) {
        return {
          content: [{ type: "text", text: "需要确认才能部署" }],
          details: { deployed: false },
          isError: true
        };
      }

      if (params.env === "prod") {
        const ok = await ctx.ui.confirm(
          `⚠️ 部署到生产环境？这会影响真实用户。`
        );
        if (!ok) {
          return {
            content: [{ type: "text", text: "用户取消生产部署" }],
            details: { deployed: false }
          };
        }
      }

      const result = await ctx.exec([
        "npm", "run", "deploy", "--", "--env", params.env
      ]);

      return {
        content: [{
          type: "text",
          text: `部署到 ${params.env} 完成\n${result.stdout}`
        }],
        details: {
          deployed: true,
          env: params.env,
          exitCode: result.code,
          logs: result.stdout
        }
      };
    }
  });
}
```

## 关键点

```mermaid
flowchart LR
  A["TypeBox schema"] --> B["模型知道参数"]
  B --> C["execute 执行"]
  C --> D["content 给模型"]
  C --> E["details 给 UI"]
  E --> F["terminate? 可选停循环"]
```

## 安全设计

- `executionMode: "sequential"` —— 部署不并行
- `confirm` 参数 —— 模型必须声明确认
- `ctx.ui.confirm()` —— 生产环境人工二次确认
- `details` —— 日志给 UI 不给模型（省 token）

## 模型怎么用

模型看到 `deploy` 工具后：

```text
我要部署到 staging 环境。
调用 deploy({ env: "staging", confirm: true })
```

## 实践项

1. [Pi 官方扩展文档](https://pi.dev/docs/latest) — 官方 registerTool 参考。判断标准：完整接口。
2. [TypeBox 文档](https://github.com/sinclairzx/typebox) — schema 语法。判断标准：参数定义。
3. [Pi 扩展指南](https://www.aibuilderclub.com/blog/pi-agent-extensions-guide) — 自定义工具分析。判断标准：设计最佳实践。

## 参考资料

- 源码: `packages/coding-agent/src/core/extensions/types.ts:449-498`（ToolDefinition）
- 源码: `packages/coding-agent/src/core/tools/`（内置工具参考）
