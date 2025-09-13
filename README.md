# AI 英语学习伴侣 - MVP 演示版蓝图

本文档旨在定义一个极简的、用于演示核心交互的单页 AI 学习应用。

---

## 1. MVP 目标

- **核心体验聚焦**: 构建一个无需登录、无需复杂导航的单一学习界面，让用户能够立即体验核心功能。
- **美观的 UI 设计**: 采用现代化、适合学生学习的桌面端 UI 设计，注重简洁、专注和视觉吸引力。
- **具体场景落地**: 以“高中英语阅读理解”为具体场景，展示课程内容、AI 助教和辅助工具的无缝结合。

---

## 2. 页面布局与功能

整个应用就是一个单一页面，采用双栏布局。

### a. 左侧主内容区 (约 70% 宽度)

- **顶部：课程标题**: 清晰展示当前学习的主题，例如：“高中英语阅读理解：科技对社会的影响”。
- **中部：课程内容**:
    - 这里将展示一篇英语阅读文章。为了实现丰富的排版和交互，内容将通过 HTML 进行渲染。
    - **内容示例 (HTML 示意)**:
      ```html
      <div>
        <h3>The Double-Edged Sword of Technology</h3>
        <p>Technology, an undeniable force in modern society, presents a complex duality. On one hand, it has revolutionized communication, connecting people across continents in an instant. Medical advancements, driven by technological innovation, have saved countless lives and extended human lifespans. Information is more accessible than ever before, empowering individuals with knowledge at their fingertips.</p>
        <p>However, this sword has a second edge. The constant connectivity has been linked to a rise in anxiety and a decline in deep, focused work. Automation, while efficient, poses a threat to traditional job markets. Furthermore, the digital divide separates those with access to technology from those without, creating new forms of inequality.</p>
        <p><strong>Key Vocabulary:</strong> <em>duality, revolutionize, innovation, connectivity, automation, digital divide</em></p>
      </div>
      ```
- **底部：互动练习区**:
    - 在文章下方，提供 2-3 个相关的单项选择题，以检验学生的理解程度。
    - 学生作答后，系统能立即给出反馈。

### b. 右侧辅助区 (约 30% 宽度)

这是一个多功能的侧边栏，包含以下核心组件：

- **AI 助教聊天框**:
    - 这是最重要的交互窗口。学生可以随时在这里输入问题，例如“What does 'duality' mean?”或“Can you explain the main idea of the second paragraph?”。
    - AI 助教将以启发式的方式回答，而不是直接给出答案。
- **多功能选项卡**:
    - **笔记 (Notes)**: 一个简单的富文本编辑器或 `textarea`，允许学生在学习时随时记录想法和摘要。
    - **知识图谱 (Knowledge Map)**: 一个可视化的知识图谱示意图。它会展示本课的核心词汇、关键语法点以及它们之间的联系。例如，以“Technology”为中心，发散出“Communication”, “Automation”, “Inequality”等节点。

---

## 3. 核心前端组件

- `LessonContent`: 负责渲染 HTML 格式的课程内容和互动练习题。
- `AITutorChat`: AI 助教聊天组件，处理用户输入、与后端 API 通信以及展示对话历史。
- `SidePanel`: 右侧边栏的容器组件，管理“笔记”和“知识图谱”的选项卡切换。
- `KnowledgeGraphView`: (示意) 用于展示知识图谱的组件。
- `NotesEditor`: 简单的笔记组件。

---

## 4. 建议前端架构与设计

- **技术栈**:
    - **构建工具与框架**: Vite + React
    - **语言**: TypeScript
    - **UI 库 (建议)**: 使用 `Shadcn/UI` 搭配 `Tailwind CSS` 来快速构建美观、可定制的组件，确保 UI 的现代化和高质量。
    - **状态管理**: Zustand 或 React Context，因为应用规模极小，全局状态需求简单。

- **设计原则**:
    - **专注模式**: UI 设计应尽量减少干扰，使用户能专注于学习内容。
    - **清晰的视觉层级**: 通过字体大小、颜色和间距，明确区分主次内容。
    - **友好的交互反馈**: 为用户的操作（如提交答案、发送消息）提供即时、清晰的视觉反馈。
    - **色调**: 建议使用柔和、护眼的色调，如淡蓝色、米色或浅灰色系作为背景，搭配清晰的文本颜色。

---

## 5. 极简用户流

1.  用户打开网页。
2.  页面直接展示英语阅读课程。
3.  用户阅读文章，并可以在右侧与 AI 助教互动或记笔记。
4.  用户完成文章下的练习题。
5.  整个过程在一个页面内完成，无需任何跳转。

---

## 6. 建议项目结构

```
.
├── .gitignore
├── index.html
├── package.json
├── README.md
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
│
├── public/
│   └── (Static assets like favicons go here)
│
└── src/
    ├── assets/
    │   └── (Images, SVGs, etc.)
    │
    ├── components/·
    │   ├── ui/               # UI components from Shadcn/UI (e.g., Button, Card, Tabs)
    │   └── layout/           # Components for page structure
    │       └── MainLayout.tsx  # Defines the main two-column layout
    │
    ├── features/             # Core feature modules
    │   ├── lesson/
    │   │   └── LessonContent.tsx
    │   │
    │   ├── ai-tutor/
    │   │   └── AITutorChat.tsx
    │   │
    │   └── side-panel/
    │       ├── NotesEditor.tsx
    │       ├── KnowledgeGraph.tsx
    │       └── SidePanel.tsx     # The tab container for Notes and KnowledgeGraph
    │
    ├── lib/
    │   └── utils.ts          # Utility functions (e.g., for Tailwind class merging)
    │
    ├── styles/
    │   └── globals.css       # Global styles and Tailwind directives
    │
    ├── App.tsx               # Main app component, assembles the layout
    └── main.tsx              # Application entry point
```
