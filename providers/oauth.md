---
title: OAuth
description: PKCE vs Device Code、7 个 OAuth provider、auth.json
order: 2
---

# OAuth

<Term name="OAuth" /> 让 Pi 用你的订阅（Claude Pro、ChatGPT Plus 等）不另付 API 费。

## 两种流程

```mermaid
flowchart LR
  A[OAuth 登录] --> B{provider}
  B -->|Anthropic/OpenAI Codex| C["PKCE<br/>本地回调服务器"]
  B -->|GitHub Copilot| D["Device Code<br/>屏幕显示码，用户去网页输入"]
  B -->|OpenRouter/Kimi/xAI/Radius| E["PKCE 或 Device"]
```

## <Term name="PKCE" /> 流程

```mermaid
sequenceDiagram
  participant U as 用户
  participant P as Pi
  participant B as 浏览器
  participant S as Provider

  P->>P: 生成 verifier + challenge
  P->>B: 打开授权 URL（带 challenge）
  B->>S: 用户登录授权
  S->>B: 重定向到 localhost:53692/callback?code=...
  B->>P: 回调带 code
  P->>S: 用 code + verifier 换 token
  S-->>P: access + refresh token
  P->>P: 存 auth.json
```

<Term name="PKCE" /> 用 verifier/challenge 防止授权码被截获。

## <Term name="Device Code" /> 流程

```mermaid
sequenceDiagram
  participant P as Pi
  participant S as Provider
  participant U as 用户

  P->>S: 请求 device code
  S-->>P: code + user_url
  P->>U: 显示 "去 URL 输入 code"
  U->>S: 浏览器输入 code 授权
  P->>S: 轮询 token
  S-->>P: token
```

适合无浏览器或无键盘的设备。GitHub Copilot 用这个。

## 7 个 OAuth Provider

| Provider | 流程 | 回调端口 |
|----------|------|---------|
| Anthropic | PKCE | 53692 |
| OpenAI Codex | PKCE | - |
| GitHub Copilot | Device Code | - |
| OpenRouter | PKCE | - |
| Kimi Coding | PKCE | - |
| xAI | PKCE | - |
| Radius | PKCE | - |

## auth.json 格式

```json
{
  "anthropic": {
    "type": "oauth",
    "refresh": "sk-ant-ort-...",
    "access": "sk-ant-oat-...",
    "expires": 1234567890
  }
}
```

<Term name="Credential Store" /> 在 `~/.pi/agent/auth.json`，每个 provider 一条。

## GitHub Copilot 特殊

```mermaid
flowchart LR
  A[GitHub OAuth] --> B[GitHub access token]
  B --> C["换 Copilot token<br/>api.github.com/copilot_internal/v2/token"]
  C --> D[拿 proxy-ep 地址]
  D --> E["启用所有 model policy<br/>POST /models/{id}/policy"]
  E --> F[拿 availableModelIds]
```

Copilot 还要额外换 Copilot 专属 token。

## 代码示例

```typescript
// Source: packages/ai/src/auth/oauth/pkce.ts
export function generatePKCE() {
  const verifier = base64url(randomBytes(32));
  const challenge = base64url(sha256(verifier));
  return { verifier, challenge };
}

// Source: packages/ai/src/auth/oauth/device-code.ts
// RFC 8628 device code 轮询，5s 间隔，slow_down 加 5s
```

## 实践项

1. [PKCE RFC 7636](https://oauth.net/2/pkce/) — PKCE 官方规范。判断标准：Pi 的实现是否符合 RFC。
2. [Pi 官方 provider 文档](https://pi.dev/docs/latest) — 官方 OAuth 说明。判断标准：哪些 provider 支持 OAuth。
3. [Pi 平台审查](https://petronellatech.com/blog/pi-dev-platform-review/) — 企业 OAuth 安全。判断标准：凭证存储的安全实践。

## 参考资料

- 源码: `packages/ai/src/auth/oauth/pkce.ts`
- 源码: `packages/ai/src/auth/oauth/device-code.ts`
- 源码: `packages/ai/src/auth/oauth/load.ts`
- 源码: `packages/ai/src/auth/credential-store.ts`
