---
title: Glossary
description: 50 条术语完整表——音标、中英释义、分类
order: 9
---

# Glossary

本 Wiki 所有 <Term name="X" /> 术语的完整列表。鼠标移到任意术语上可看音标和释义。

## 怎么用

在 md 里写 `<Term name="PTY" />`，渲染时变成带 hover tooltip 的词。完整用法见 [Term 组件设计](https://github.com/earendil-works/pi/wiki)。

## 按分类浏览

### Architecture（架构）

- <Term name="Harness" />
- <Term name="AgentLane" />
- <Term name="ExtensionFactory" />
- <Term name="Event Bus" />
- <Term name="ExtensionAPI" />
- <Term name="Mutation Queue" />

### Concept（概念）

- <Term name="Agent Loop" />
- <Term name="Progressive Disclosure" />
- <Term name="RAG" />
- <Term name="System Prompt" />
- <Term name="Context File" />
- <Term name="Tool Execution Mode" />

### Session（会话）

- <Term name="Compaction" />
- <Term name="Session Entry" />
- <Term name="Branch" />
- <Term name="Fork" />
- <Term name="Clone" />
- <Term name="leafId" />

### Provider（模型供应商）

- <Term name="Context Window" />
- <Term name="Token" />
- <Term name="API Adapter" />
- <Term name="stopReason" />
- <Term name="Thinking Level" />
- <Term name="Exponential Backoff" />
- <Term name="Context Overflow" />
- <Term name="Model Catalog" />

### Auth（认证）

- <Term name="OAuth" />
- <Term name="PKCE" />
- <Term name="Device Code" />
- <Term name="OAuth Provider" />
- <Term name="Credential Store" />

### Protocol（协议）

- <Term name="MCP" />
- <Term name="SSE" />

### Data（数据格式）

- <Term name="JSONL" />
- <Term name="seq" />

### Tooling（工具链）

- <Term name="TypeBox" />
- <Term name="jiti" />
- <Term name="ripgrep" />
- <Term name="fd" />
- <Term name="Unified Patch" />
- <Term name="NFKC" />

### UI（界面）

- <Term name="Widget" />
- <Term name="Overlay" />
- <Term name="Hot-Reload" />

### Platform（平台）

- <Term name="PTY" />
- <Term name="Detached Process" />
- <Term name="OSC 11" />
- <Term name="COLORFGBG" />

### Customization（定制）

- <Term name="Skill" />
- <Term name="Prompt Template" />

## 术语词典文件

所有术语定义在 `.vitepress/terms.json`，每条 4 字段：

```json
{
  "PTY": {
    "phonetic": "ˌpiː tiː waɪ",
    "en": "Pseudo-terminal...",
    "zh": "伪终端...",
    "category": "Platform"
  }
}
```

想加新术语？编辑 `terms.json`，`/reload` 后生效（dev 模式热重载）。

## 实践项

1. [Pi 官方文档](https://pi.dev/docs/latest) — 官方术语对照。判断标准：本 Wiki 的术语解释是否和官方一致。
2. [Agent Skills 标准](https://agentskills.io) — <Term name="Skill" /> 的跨工具标准。判断标准：Pi 的 Skill 实现是否符合标准。
3. [PKCE RFC 7636](https://oauth.net/2/pkce/) — <Term name="PKCE" /> 的官方规范。判断标准：Pi 的 OAuth 实现是否符合 RFC。

## 参考资料

- 源码: `wiki/.vitepress/terms.json`（50 条术语定义）
- 源码: `wiki/.vitepress/theme/Term.vue`（Term 组件实现）
- [IPA 音标参考](https://en.wikipedia.org/wiki/International_Phonetic_Alphabet)
