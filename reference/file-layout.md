---
title: File Layout
description: ~/.pi/agent/ 目录结构
order: 5
---

# File Layout

Pi 的所有配置和会话文件在哪。

## 用户级目录

```
~/.pi/agent/
├── auth.json              # provider 凭证
├── models.json            # 自定义 provider/模型
├── settings.json          # 全局设置
├── AGENTS.md              # 全局项目指令
├── APPEND_SYSTEM.md       # 追加系统提示
├── SYSTEM.md              # 替换系统提示（慎用）
├── mcp.json               # MCP server 配置
├── skills/                # 用户级 skills
│   └── <name>/SKILL.md
├── prompts/               # 用户级 prompt templates
│   └── <name>.md
├── extensions/            # 用户级 extensions
│   └── <name>.ts
├── themes/                # 用户级 themes
│   └── <name>.json
├── packages/              # 已装的 pi 包
└── sessions/              # 会话文件
    └── --D-my-project--/
        └── 2026-08-18T12-30-00_abc.jsonl
```

## 项目级目录

```
.pi/
├── AGENTS.md              # 项目指令
├── SYSTEM.md
├── mcp.json               # 项目级 MCP
├── skills/
├── prompts/
├── extensions/
└── settings.json          # 覆盖用户级
```

项目根的 `AGENTS.md` 和 `CLAUDE.md` 也被加载（不需要在 `.pi/` 下）。

## 会话文件命名

```mermaid
flowchart LR
  A["sessions/"] --> B["--D-my-project--/"]
  B --> C["2026-08-18T12-30-00_abc123.jsonl"]
```

目录名 = 工作目录编码：

```typescript
// Source: packages/coding-agent/src/core/session-manager.ts:479
`--${cwd.replace(/^[/\\]/, "").replace(/[/\\:]/g, "-")}--`
```

文件名 = ISO 时间戳 + UUIDv7。

## auth.json 格式

```json
{
  "anthropic": { "type": "oauth", "refresh": "...", "access": "...", "expires": 0 },
  "openai": { "type": "api_key", "key": "sk-..." }
}
```

## 代码示例

```typescript
// Source: packages/coding-agent/src/utils/paths.ts
// 路径解析
```

## 实践项

1. [Pi 官方文档](https://pi.dev/docs/latest) — 官方文件布局。判断标准：本表是否完整。
2. [Pi 上手教程](https://deepakness.com/blog/pi-agent-setup/) — 实际文件用法。判断标准：配置管理。
3. [Pi 安全文档](https://github.com/earendil-works/pi/blob/main/SECURITY.md) — 凭证文件安全。判断标准：auth.json 保护。

## 参考资料

- 源码: `packages/coding-agent/src/utils/paths.ts`
- 源码: `packages/coding-agent/src/core/session-manager.ts`
