# Pawmate 🐾

Pawmate 是一个宠物领养与管理平台，连接领养者与救助者。

## 核心功能
- **宠物浏览与搜索**：浏览待领养的宠物，支持按物种过滤。
- **用户认证**：集成 Supabase Auth 提供的登录与注册功能。
- **宠物发布**：救助者可以发布待领养宠物的详细信息。
- **个人中心**：管理个人资料、收藏和领养申请。

## 技术栈
- **前端**: React, TypeScript, Vite
- **后端**: Node.js, Express, TypeScript
- **数据库**: Supabase (PostgreSQL + Auth)

## 开发者快速开始

### 后端设置
1. 进入 `server` 目录。
2. 安装依赖: `npm install`
3. 创建 `.env` 文件（参考 `.env.example`）并填入您的 Supabase 凭据。
4. 运行开发服务器: `npm run dev`

### 前端设置
1. 在根目录安装依赖: `npm install`
2. 运行开发服务器: `npm run dev`
3. 访问 `http://localhost:4000` (或控制台显示的端口)

## 数据库架构
数据库架构定义在 `server/db/schema.sql` 中。
