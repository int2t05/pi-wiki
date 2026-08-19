---
title: Skills
description: SKILL.md 格式、发现、渐进式披露
order: 3
---

# Skills

<Term name="Skill" /> 是按需加载的能力包——名字常驻提示，内容用时才读。

## SKILL.md 格式

```yaml
---
name: code-review
description: 严格代码审查，按四轴打分
disable-model-invocation: false
---

# Code Review Skill

按安全/正确性/可读性/性能四轴审查...
```

| 字段 | 规则 |
|------|------|
| `name` | 小写字母+数字+连字符，≤ 64 字符，须匹配目录名 |
| `description` | ≤ 1024 字符，必填 |
| `disable-model-invocation` | true 则不进系统提示列表，只能 `/skill:name` 调 |

## 发现位置

```mermaid
flowchart LR
  A["~/.pi/agent/skills/<name>/SKILL.md<br/>用户级"]
  B[".pi/skills/<name>/SKILL.md<br/>项目级"]
  C["skillPaths 显式路径"]
  D[加载] --> A
  D --> B
  D --> C
```

## <Term name="Progressive Disclosure" />

```mermaid
flowchart LR
  A[系统提示] --> B["<available_skills>"]
  B --> C["<skill name='code-review'>"]
  C --> D["<description>...</description>"]
  D --> E["<location>.pi/skills/code-review/SKILL.md</location>"]
  E --> F{模型需要?}
  F -->|否| G[不占额外 token]
  F -->|是| H["用 read 读 location"]
  H --> I[完整内容进 context]
```

每个 skill 名字+描述常驻约 50 token。完整内容（可能几百 token）按需加载。

## Agent Skills 标准

Pi 的 skill 格式遵循 [agentskills.io](https://agentskills.io) 标准——跨工具兼容。Claude Code、Cursor 等也支持。

## 调用方式

```text
/skill:code-review
```

或模型自动判断需要时调用。

## 验证规则

- name 格式：`^[a-z0-9-]+$`，无首尾/连续连字符
- name 必须匹配父目录名
- description 必填

## 代码示例

```typescript
// Source: packages/coding-agent/src/core/skills.ts
export interface Skill {
  name: string;
  description: string;
  content: string;
  filePath: string;
  baseDir: string;
  sourceInfo: SourceInfo;
  disableModelInvocation?: boolean;
}

// Source: packages/agent/src/harness/skills.ts
// formatSkillsForSystemPrompt(skills)
// 生成 <available_skills> XML
```

## 实践项

1. [Agent Skills 标准](https://agentskills.io) — 跨工具 skill 格式规范。判断标准：Pi 的实现是否符合标准。
2. [Pi 官方 skills 文档](https://pi.dev/docs/latest) — 官方 skill 说明。判断标准：完整字段。
3. [Pi 扩展指南](https://www.aibuilderclub.com/blog/pi-agent-extensions-guide) — skill vs extension 的选择。判断标准：何时用 skill 何时用扩展。

## 参考资料

- 源码: `packages/coding-agent/src/core/skills.ts`
- 源码: `packages/agent/src/harness/skills.ts`
- [agentskills.io](https://agentskills.io)
