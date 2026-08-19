---
title: Permission Model
description: project_trust、危险命令拦截、容器化
order: 10
---

# Permission Model

Pi 默认 YOLO——没有权限闸。要安全，自己加。

## 对比 Claude Code

```mermaid
flowchart LR
  subgraph "Claude Code（5 种模式）"
    CC1[default]
    CC2[acceptEdits]
    CC3[plan]
    CC4[dontAsk]
    CC5[bypassPermissions]
  end
  subgraph "Pi（默认无）"
    P1[YOLO<br/>全放行]
    P2[project_trust<br/>首次确认]
  end
```

## project_trust

首次进有 `.pi/` 目录的项目，Pi 会问"信任这个项目吗"：

```mermaid
sequenceDiagram
  User->>Pi: pi（在 .pi/ 项目里）
  Pi->>User: 信任此项目？
  User->>Pi: 是
  Pi->>Pi: /trust 保存决定
  Pi-->>User: 以后不再问
```

这只是首次确认，**不是逐命令审批**。

## 自己加权限闸

### 方式 1：扩展拦截

```typescript
// ~/.pi/agent/extensions/permission-gate.ts
export default function (pi) {
  pi.on("tool_call", async (ctx) => {
    if (ctx.toolName !== "bash") return;
    const cmd = ctx.args.command;
    if (/\brm\s+-rf\b|sudo\b|git\s+push\s+--force/.test(cmd)) {
      const ok = await ctx.ui.confirm(`危险：\n  ${cmd}\n确认？`);
      if (!ok) return { block: "用户拒绝" };
    }
  });
}
```

### 方式 2：APPEND_SYSTEM.md 铁律

```markdown
- 含 rm -rf、git push --force、sudo 的命令执行前必须问我。
- 改 .env、生产配置前必须问我。
```

靠模型自觉，不如扩展可靠。

### 方式 3：容器化

```mermaid
flowchart LR
  A[Pi] --> B[Docker 容器]
  B --> C[只读挂载源码]
  B --> D[网络隔离]
  B --> E[资源限制]
```

见 `packages/coding-agent/docs/containerization.md`，支持 Gondolin、Docker、OpenShell 三种模式。

## SDK 模式的硬保证

SDK 可以**完全剥掉工具**：

```typescript
const { session } = await createAgentSession({
  noTools: "builtin",  // 删掉 read/write/edit/bash
  customTools: [mySafeTool],  // 只留你写的
});
```

模型物理上碰不到文件系统——比任何权限对话框都强。

## 代码示例

```typescript
// Source: packages/coding-agent/src/core/trust-manager.ts
// project_trust 逻辑
```

## 实践项

1. [Pi 安全文档](https://github.com/earendil-works/pi/blob/main/SECURITY.md) — 官方安全边界说明。判断标准：Pi 的安全设计意图。
2. [Pi 平台审查](https://petronellatech.com/blog/pi-dev-platform-review/) — Petronella Tech 企业视角。判断标准：生产环境的安全实践。
3. [Pi vs Claude Code](https://www.contextstudios.ai/comparisons/pi-agent-vs-claude-code) — 权限模型对比。判断标准：YOLO vs deny-first 的取舍。

## 参考资料

- 源码: `packages/coding-agent/src/core/trust-manager.ts`
- 源码: `packages/coding-agent/docs/containerization.md`
- 源码: `SECURITY.md`
