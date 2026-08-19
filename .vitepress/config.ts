import { defineConfig } from 'vitepress';
import { withMermaid } from 'vitepress-plugin-mermaid';

export default withMermaid(
  defineConfig({
    lang: 'zh-CN',
    title: 'Pi Agent Wiki',
    description: '基于源码的 Pi Agent 深度解析文档',
    cleanUrls: true,
    lastUpdated: true,
    base: '/pi-wiki/',
    head: [
      ['link', { rel: 'icon', href: '/pi-wiki/favicon.ico' }],
    ],

    themeConfig: {
      outline: { level: [2, 3], label: '本页内容' },
      search: { provider: 'local' },
      sidebar: {
        '/intro/': [
          {
            text: '入门',
            items: [
              { text: '总览', link: '/intro/overview' },
              { text: '设计哲学', link: '/intro/philosophy' },
              { text: '快速上手', link: '/intro/quickstart' },
              { text: '架构总览', link: '/intro/architecture' },
              { text: '安装详解', link: '/intro/installation' },
              { text: '第一次会话', link: '/intro/first-session' },
            ],
          },
        ],
        '/packages/': [
          {
            text: 'Workspace 包',
            items: [
              { text: 'coding-agent', link: '/packages/coding-agent' },
              { text: 'ai', link: '/packages/ai' },
              { text: 'agent-core', link: '/packages/agent-core' },
              { text: 'tui', link: '/packages/tui' },
              { text: 'telemetry', link: '/packages/telemetry' },
              { text: 'protocol', link: '/packages/protocol' },
              { text: 'client', link: '/packages/client' },
              { text: 'server', link: '/packages/server' },
              { text: 'session-backends', link: '/packages/session-backends' },
              { text: 'evals', link: '/packages/evals' },
            ],
          },
        ],
        '/concepts/': [
          {
            text: '核心概念',
            items: [
              { text: 'Agent Loop', link: '/concepts/agent-loop' },
              { text: 'Tools 工具集', link: '/concepts/tools' },
              { text: 'Session Tree 会话树', link: '/concepts/session-tree' },
              { text: 'Compaction 压缩', link: '/concepts/compaction' },
              { text: 'Context Engineering', link: '/concepts/context-engineering' },
              { text: 'System Prompt', link: '/concepts/system-prompt' },
              { text: 'Events 事件总线', link: '/concepts/events' },
              { text: 'Message Flow', link: '/concepts/message-flow' },
              { text: 'Tool Anatomy', link: '/concepts/tool-anatomy' },
              { text: 'Permission Model', link: '/concepts/permission-model' },
              { text: 'File Mutation', link: '/concepts/file-mutation' },
            ],
          },
        ],
        '/modes/': [
          {
            text: '运行模式',
            items: [
              { text: 'Interactive 交互', link: '/modes/interactive' },
              { text: 'Print 打印', link: '/modes/print' },
              { text: 'RPC 远程调用', link: '/modes/rpc' },
              { text: 'JSON Event', link: '/modes/json-event' },
              { text: 'SDK 编程式', link: '/modes/sdk' },
              { text: '模式选择指南', link: '/modes/mode-selection' },
            ],
          },
        ],
        '/customization/': [
          {
            text: '定制与扩展',
            items: [
              { text: 'Extensions 扩展', link: '/customization/extensions' },
              { text: '扩展生命周期', link: '/customization/extension-lifecycle' },
              { text: 'Skills 技能', link: '/customization/skills' },
              { text: 'Prompt Templates', link: '/customization/prompt-templates' },
              { text: 'Themes 主题', link: '/customization/themes' },
              { text: 'Custom Providers', link: '/customization/custom-providers' },
              { text: 'Keybindings', link: '/customization/keybindings' },
              { text: 'Message Renderers', link: '/customization/message-renderers' },
            ],
          },
        ],
        '/providers/': [
          {
            text: '模型与 Provider',
            items: [
              { text: 'Provider 总览', link: '/providers/overview' },
              { text: 'OAuth 认证', link: '/providers/oauth' },
              { text: 'Models 模型目录', link: '/providers/models' },
              { text: '自定义模型', link: '/providers/custom-models' },
              { text: 'API Adapters', link: '/providers/api-adapters' },
              { text: 'Context Overflow', link: '/providers/overflow' },
              { text: 'Retry 重试', link: '/providers/retry' },
            ],
          },
        ],
        '/platform/': [
          {
            text: '平台适配',
            items: [
              { text: 'Windows', link: '/platform/windows' },
              { text: 'Termux', link: '/platform/termux' },
              { text: 'tmux 集成', link: '/platform/tmux' },
              { text: '容器化', link: '/platform/containerization' },
              { text: '终端配置', link: '/platform/terminal-setup' },
            ],
          },
        ],
        '/reference/': [
          {
            text: '参考',
            items: [
              { text: 'CLI 参数', link: '/reference/cli' },
              { text: '环境变量', link: '/reference/env-vars' },
              { text: 'Settings', link: '/reference/settings' },
              { text: 'Keybindings', link: '/reference/keybindings' },
              { text: '文件布局', link: '/reference/file-layout' },
              { text: 'Session Format', link: '/reference/session-format' },
              { text: 'Compaction Format', link: '/reference/compaction-format' },
              { text: '构建顺序', link: '/reference/build-order' },
              { text: '术语表', link: '/reference/glossary' },
              { text: 'Extension API', link: '/reference/extension-api' },
            ],
          },
        ],
        '/examples/': [
          {
            text: '示例',
            items: [
              { text: 'Hello Extension', link: '/examples/hello-extension' },
              { text: 'Plan Mode', link: '/examples/plan-mode' },
              { text: 'Subagent', link: '/examples/subagent' },
              { text: 'Doom Overlay', link: '/examples/doom-overlay' },
              { text: 'Custom Tool', link: '/examples/custom-tool' },
              { text: 'Custom Compaction', link: '/examples/custom-compaction' },
              { text: 'SDK Usage', link: '/examples/sdk-usage' },
              { text: '扩展索引', link: '/examples/extension-index' },
            ],
          },
        ],
      },
      nav: [
        { text: '入门', link: '/intro/overview' },
        { text: '核心概念', link: '/concepts/agent-loop' },
        { text: '包', link: '/packages/coding-agent' },
        { text: '定制', link: '/customization/extensions' },
        { text: 'Provider', link: '/providers/overview' },
        { text: '参考', link: '/reference/cli' },
      ],
      socialLinks: [
        { icon: 'github', link: 'https://github.com/earendil-works/pi' },
      ],
      footer: {
        message: '基于源码分析，非官方文档',
        copyright: 'MIT License — 内容基于 github.com/earendil-works/pi',
      },
    },
  })
);
