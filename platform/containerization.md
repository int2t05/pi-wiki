---
title: Containerization
description: Docker/容器化部署——三种模式
order: 4
---

# Containerization

Pi 默认 YOLO。要安全隔离，跑容器里。

## 三种模式

```mermaid
flowchart LR
  A[容器化] --> B["Gondolin<br/>本地 Linux 微容器"]
  A --> C["Docker<br/>标准容器"]
  A --> D["OpenShell<br/>受控沙箱"]
```

## Gondolin

轻量本地隔离——在主机认证，命令跑进本地 Linux 微容器。

```mermaid
flowchart LR
  A[Pi 主机] --> B[认证]
  B --> C[Gondolin 扩展]
  C --> D[Linux 微容器]
  D --> E[命令执行]
```

## Docker

标准容器化——Pi 跑在 Docker 里，源码只读挂载。

```dockerfile
FROM node:22
RUN npm install -g @earendil-works/pi-coding-agent
WORKDIR /workspace
# 挂载源码只读
```

```bash
docker run -it \
  -v ~/.pi/agent:/root/.pi/agent \
  -v /d/my-project:/workspace:ro \
  pi-image
```

## OpenShell

受控沙箱——限制文件系统访问和网络。

## 何时容器化

| 场景 | 建议 |
|------|------|
| 不信任的代码 | 容器化 |
| 生产环境 | 容器化 |
| 个人开发 | 不需要 |
| CI/CD | Docker |

## 代码示例

```bash
# Source: packages/coding-agent/docs/containerization.md
# 三种模式的完整配置
```

## 实践项

1. [Pi 官方容器化文档](https://pi.dev/docs/latest) — 官方三种模式说明。判断标准：选择依据。
2. [Pi 安全文档](https://github.com/earendil-works/pi/blob/main/SECURITY.md) — 安全边界。判断标准：容器化能防什么。
3. [Pi 平台审查](https://petronellatech.com/blog/pi-dev-platform-review/) — 企业容器化实践。判断标准：生产部署。

## 参考资料

- 源码: `packages/coding-agent/docs/containerization.md`
- 源码: `packages/coding-agent/examples/extensions/gondolin/`
- 源码: `packages/coding-agent/examples/extensions/sandbox/`
