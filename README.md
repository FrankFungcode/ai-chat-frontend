# AI 对话前端项目

## 项目简介

这是一个基于 React + TypeScript 的 AI 对话前端应用，通过 GraphQL 与后端 Serverless 服务通信，最终部署在 Cloudflare Pages 上。

## 技术选型

### 核心技术栈

- **框架**: React 18+
- **语言**: TypeScript 5+
- **构建工具**: Vite 5+
- **包管理器**: pnpm (推荐) / npm / yarn

### 主要依赖

- **GraphQL 客户端**: @apollo/client
- **UI 框架**: Tailwind CSS
- **路由**: React Router v6
- **状态管理**:
  - React Query (服务端状态)
  - Zustand (客户端状态)
- **HTTP 客户端**: GraphQL (Apollo Client)
- **UI 组件库**:
  - Headless UI (可选)
  - Radix UI (可选)
- **图标**: lucide-react
- **表单处理**: React Hook Form
- **校验**: Zod

### 开发工具

- **代码规范**: ESLint + Prettier
- **Git 钩子**: Husky + lint-staged
- **CSS**: PostCSS + Autoprefixer
- **类型检查**: TypeScript

## 项目结构

```
ai-chat-frontend/
├── public/                 # 静态资源
├── src/
│   ├── assets/            # 图片、字体等资源
│   ├── components/        # 可复用组件
│   │   ├── chat/         # 聊天相关组件
│   │   ├── common/       # 通用组件
│   │   └── layout/       # 布局组件
│   ├── graphql/          # GraphQL 相关
│   │   ├── queries/      # 查询语句
│   │   ├── mutations/    # 变更语句
│   │   └── client.ts     # Apollo Client 配置
│   ├── hooks/            # 自定义 Hooks
│   ├── pages/            # 页面组件
│   ├── store/            # 状态管理
│   ├── types/            # TypeScript 类型定义
│   ├── utils/            # 工具函数
│   ├── App.tsx           # 应用入口组件
│   ├── main.tsx          # 应用入口文件
│   └── vite-env.d.ts     # Vite 类型声明
├── .env.example          # 环境变量示例
├── .eslintrc.json        # ESLint 配置
├── .gitignore            # Git 忽略文件
├── .prettierrc           # Prettier 配置
├── index.html            # HTML 入口
├── package.json          # 项目配置
├── postcss.config.js     # PostCSS 配置
├── tailwind.config.js    # Tailwind CSS 配置
├── tsconfig.json         # TypeScript 配置
└── vite.config.ts        # Vite 配置
```

## 环境变量

创建 `.env` 文件（参考 `.env.example`）：

```bash
# GraphQL API 端点
VITE_GRAPHQL_ENDPOINT=https://your-worker.workers.dev/graphql

# 应用配置
VITE_APP_TITLE=AI Chat
```

## 快速开始

### 1. 安装依赖

```bash
# 使用 pnpm (推荐)
pnpm install

# 或使用 npm
npm install

# 或使用 yarn
yarn install
```

### 2. 启动开发服务器

```bash
# 使用 pnpm
pnpm dev

# 或使用 npm
npm run dev

# 或使用 yarn
yarn dev
```

访问 http://localhost:5173

### 3. 构建生产版本

```bash
# 使用 pnpm
pnpm build

# 或使用 npm
npm run build

# 或使用 yarn
yarn build
```

### 4. 预览生产构建

```bash
# 使用 pnpm
pnpm preview

# 或使用 npm
npm run preview

# 或使用 yarn
yarn preview
```

## 开发指南

### GraphQL 查询示例

```typescript
// src/graphql/queries/chat.ts
import { gql } from '@apollo/client';

export const SEND_MESSAGE = gql`
  mutation SendMessage($message: String!) {
    sendMessage(message: $message) {
      id
      content
      role
      createdAt
    }
  }
`;

export const GET_CHAT_HISTORY = gql`
  query GetChatHistory {
    chatHistory {
      id
      content
      role
      createdAt
    }
  }
`;
```

### 组件示例

```typescript
// src/components/chat/ChatMessage.tsx
import { FC } from 'react';

interface ChatMessageProps {
  content: string;
  role: 'user' | 'assistant';
  timestamp: string;
}

export const ChatMessage: FC<ChatMessageProps> = ({ content, role, timestamp }) => {
  return (
    <div className={`flex ${role === 'user' ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-[70%] rounded-lg p-4 ${
        role === 'user' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-900'
      }`}>
        <p>{content}</p>
        <span className="text-xs opacity-70">{timestamp}</span>
      </div>
    </div>
  );
};
```

## 部署到 Cloudflare Pages

### 方式一：通过 Cloudflare Dashboard

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. 选择 "Pages" > "创建项目"
3. 连接 GitHub 仓库
4. 配置构建设置：
   - **构建命令**: `npm run build`
   - **构建输出目录**: `dist`
   - **环境变量**: 添加 `VITE_GRAPHQL_ENDPOINT`
5. 点击 "保存并部署"

### 方式二：通过 Wrangler CLI

```bash
# 安装 Wrangler
npm install -g wrangler

# 登录 Cloudflare
wrangler login

# 部署
wrangler pages deploy dist
```

### 配置文件示例 (wrangler.toml)

```toml
name = "ai-chat-frontend"
compatibility_date = "2024-01-01"

[site]
bucket = "./dist"
```

## 代码规范

### 提交规范

使用 Conventional Commits 规范：

- `feat`: 新功能
- `fix`: 修复 bug
- `docs`: 文档更新
- `style`: 代码格式调整
- `refactor`: 重构
- `test`: 测试相关
- `chore`: 构建/工具链相关

示例：
```bash
git commit -m "feat: 添加聊天消息组件"
git commit -m "fix: 修复消息发送失败的问题"
```

## 性能优化建议

1. **代码分割**: 使用 React.lazy() 和 Suspense 进行路由级别的代码分割
2. **图片优化**: 使用 WebP 格式，适当压缩
3. **缓存策略**: 配置 Cloudflare Pages 的缓存规则
4. **Bundle 分析**: 使用 `rollup-plugin-visualizer` 分析包大小
5. **懒加载**: 对非首屏组件进行懒加载

## 常见问题

### Q: 如何配置代理解决开发环境跨域问题？

A: 在 `vite.config.ts` 中配置：

```typescript
export default defineConfig({
  server: {
    proxy: {
      '/graphql': {
        target: 'http://localhost:8787',
        changeOrigin: true,
      },
    },
  },
});
```

### Q: 如何处理 GraphQL 错误？

A: 使用 Apollo Client 的错误处理机制：

```typescript
import { onError } from '@apollo/client/link/error';

const errorLink = onError(({ graphQLErrors, networkError }) => {
  if (graphQLErrors) {
    graphQLErrors.forEach(({ message, locations, path }) =>
      console.error(`[GraphQL error]: Message: ${message}`)
    );
  }
  if (networkError) {
    console.error(`[Network error]: ${networkError}`);
  }
});
```

## 相关资源

- [React 文档](https://react.dev/)
- [TypeScript 文档](https://www.typescriptlang.org/)
- [Vite 文档](https://vitejs.dev/)
- [Apollo Client 文档](https://www.apollographql.com/docs/react/)
- [Tailwind CSS 文档](https://tailwindcss.com/)
- [Cloudflare Pages 文档](https://developers.cloudflare.com/pages/)

## License

MIT
