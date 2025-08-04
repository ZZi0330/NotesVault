# 笔记库 / Notes Vault

一个基于 React + TypeScript 构建的现代化笔记管理应用，支持标签分类和响应式设计。

A modern note-taking application built with React + TypeScript, featuring tag-based organization and responsive design.

## ✨ 功能特性 / Features

### 中文
- 📝 **笔记管理**: 创建、编辑、删除和查看笔记
- 🏷️ **标签系统**: 为笔记添加标签，支持按标签筛选
- 📱 **响应式设计**: 完美适配桌面端和移动端
- 🎨 **现代化UI**: 使用 Tailwind CSS 构建的美观界面
- 💾 **本地存储**: 使用 Zustand 进行状态管理，数据持久化存储
- 🚀 **快速导航**: 基于 TanStack Router 的单页面应用路由
- ✨ **动画效果**: 集成 GSAP 动画库，提供流畅的用户体验

### English
- 📝 **Note Management**: Create, edit, delete, and view notes
- 🏷️ **Tag System**: Add tags to notes and filter by tags
- 📱 **Responsive Design**: Perfect adaptation for desktop and mobile
- 🎨 **Modern UI**: Beautiful interface built with Tailwind CSS
- 💾 **Local Storage**: State management with Zustand and persistent data storage
- 🚀 **Fast Navigation**: Single-page application routing with TanStack Router
- ✨ **Animations**: Integrated GSAP animation library for smooth user experience

## 🛠️ 技术栈 / Tech Stack

- **Frontend Framework**: React 19 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS 4.x
- **State Management**: Zustand
- **Routing**: TanStack Router
- **Icons**: Lucide React
- **Animations**: GSAP
- **Development**: ESLint + TypeScript ESLint

## 📁 项目结构 / Project Structure

```
src/
├── components/          # 可复用组件 / Reusable components
│   └── Navigation.tsx   # 导航组件 / Navigation component
├── pages/              # 页面组件 / Page components
│   ├── NotesListPage.tsx    # 笔记列表页 / Notes list page
│   ├── NoteDetailsPage.tsx  # 笔记详情页 / Note details page
│   ├── NoteEditPage.tsx     # 笔记编辑页 / Note edit page
│   ├── NoteVaultPage.tsx    # 笔记库主页 / Note vault home
│   └── TagesPage.tsx        # 标签管理页 / Tags management page
├── routes/             # 路由配置 / Route configuration
├── store/              # 状态管理 / State management
│   └── noteStore.tsx   # 笔记状态存储 / Note state store
├── types/              # TypeScript 类型定义 / TypeScript type definitions
└── App.tsx             # 应用主组件 / Main app component
```

## 🚀 快速开始 / Quick Start

### 安装依赖 / Install Dependencies
```bash
npm install
```

### 启动开发服务器 / Start Development Server
```bash
npm run dev
```

### 构建生产版本 / Build for Production
```bash
npm run build
```

### 代码检查 / Lint Code
```bash
npm run lint
```

### 预览生产构建 / Preview Production Build
```bash
npm run preview
```

## 📱 页面功能 / Page Features

### 笔记库主页 / Note Vault Home
- 展示应用概览和快速导航

### 笔记列表页 / Notes List Page
- 显示所有笔记的网格布局
- 支持按标签筛选笔记
- 显示笔记标题、内容预览和标签
- 响应式设计，支持不同屏幕尺寸

### 笔记详情页 / Note Details Page
- 查看完整的笔记内容
- 显示笔记的所有标签

### 笔记编辑页 / Note Edit Page
- 创建新笔记或编辑现有笔记
- 支持标题和内容编辑
- 标签管理功能

### 标签管理页 / Tags Management Page
- 管理所有标签
- 创建、编辑和删除标签

## 💾 数据存储 / Data Storage

应用使用 Zustand 进行状态管理，数据通过浏览器的 localStorage 进行持久化存储，包括：

The application uses Zustand for state management with persistent storage via browser localStorage, including:

- 笔记数据（标题、内容、标签、创建/更新时间）/ Note data (title, content, tags, timestamps)
- 标签数据（名称、ID）/ Tag data (name, ID)

## 🎨 UI 设计 / UI Design

- 深色主题设计 / Dark theme design
- 使用 Tailwind CSS 实现响应式布局 / Responsive layout with Tailwind CSS
- Lucide React 图标库 / Lucide React icon library
- GSAP 动画效果 / GSAP animations
- 移动端友好的导航菜单 / Mobile-friendly navigation menu


