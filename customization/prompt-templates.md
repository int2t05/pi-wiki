---
title: Prompt Templates
description: Markdown+YAML、变量替换、斜杠展开
order: 4
---

# Prompt Templates

<Term name="Prompt Template" /> 是预设提示词——打 `/name` 展开成完整消息。

## 格式

```markdown
---
description: 严格代码审查
argument-hint: <文件路径>
---
审查以下代码，关注：
1. 安全漏洞
2. 性能问题
3. 可读性

文件：$1
```

| 字段 | 作用 |
|------|------|
| `description` | 可选，autocomplete 显示 |
| `argument-hint` | 可选，参数提示 |
| 正文 | 模板内容，支持变量替换 |

## 变量替换

| 模式 | 替换为 |
|------|--------|
| `$1`, `$2`... | 位置参数（1-indexed） |
| `$@`, `$ARGUMENTS` | 所有参数空格连接 |
| `${1:-default}` | 位置参数带默认值 |
| `${@:-default}` | 全部参数带默认值 |
| `${@:N}` | 从第 N 个开始的参数 |
| `${@:N:L}` | 从第 N 个开始取 L 个 |

## 发现位置

```mermaid
flowchart LR
  A["~/.pi/agent/prompts/<name>.md<br/>用户级"]
  B[".pi/prompts/<name>.md<br/>项目级"]
  C[加载] --> A
  C --> B
```

非递归扫描，只 `.md` 文件。

## 斜杠展开

```text
/review src/app.ts
```

展开为：

```text
审查以下代码，关注：
1. 安全漏洞
2. 性能问题
3. 可读性

文件：src/app.ts
```

## 和 Skill 的区别

| | Skill | Template |
|--|-------|---------|
| 本质 | 能力包（说明+可能带脚本） | 预设提示词 |
| 加载 | 渐进式（模型可自动触发） | 用户 `/name` 触发 |
| 复杂度 | 可带可执行脚本 | 纯 Markdown |
| 标准 | Agent Skills 标准 | Pi 专属 |

## 代码示例

```typescript
// Source: packages/coding-agent/src/core/prompt-templates.ts
export interface PromptTemplate {
  name: string;
  description?: string;
  content: string;
  argumentHint?: string;
  filePath: string;
  sourceInfo: SourceInfo;
}

// substituteArgs(content, args)
// 处理 $1, $@, ${1:-default}, ${@:N:L}
```

## 实践项

1. [Pi 官方文档](https://pi.dev/docs/latest) — 官方 template 说明。判断标准：变量替换语法。
2. [Pi Crash Course](https://www.youtube.com/watch?v=N30XGyPrr6I) — 视频演示创建 template。判断标准：实际工作流。
3. [Pi 上手教程](https://alejandro-ao.com/pi-agent-overview/) — 让 Pi 自己写 template。判断标准：元能力用法。

## 参考资料

- 源码: `packages/coding-agent/src/core/prompt-templates.ts`
- 源码: `packages/agent/src/harness/prompt-templates.ts`
