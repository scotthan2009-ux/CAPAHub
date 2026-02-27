# PRD：CAPA-Hub 内部学习与实战管理平台 (V4.0 优化版)

## 文档修订说明

**优化重点：**
- 补充缺失的用户研究与成功指标
- 细化技术实现的可行性分析
- 增强 AI 引导逻辑的防呆设计
- 明确开发优先级与 MVP 范围
- 添加可测试的验收标准

---

## 1. 项目概览

### 1.1 问题陈述

**现状痛点：**
- ECI 集团 PM 在处理质量事故时，80% 的 CAPA 报告仅停留在表面原因（如"译员疏忽"）
- 缺乏系统性的根因分析训练，导致预防措施无效，同类问题重复发生
- 现有培训材料碎片化，优秀案例与实操脱节

**目标用户画像：**
- **初级 PM（60%）：** 入职 < 1 年，未接触过 ISO 9001 质量体系
- **中级 PM（30%）：** 了解基本概念，但缺乏深度分析能力
- **高级 PM（10%）：** 需要快速参考模板和最佳实践

### 1.2 成功指标 (KPIs)

| 指标 | 基线值 | 目标值 | 衡量方式 |
|------|--------|--------|----------|
| CAPA 报告合格率 | 35% | 75% | 质量审核团队评分 |
| 深层根因分析占比 | 20% | 60% | 系统自动检测（基于 5-Whys 深度） |
| 培训完成率 | - | 90% | 理论学院课程完成数据 |
| 平均报告产出时间 | 4 小时 | 2 小时 | 沙盒会话时长统计 |

---

## 2. 网站层级架构 (优化版)

### 2.1 信息架构调整

**关键优化：**
1. **减少层级深度：** 从 3 层减至 2 层，避免迷失
2. **增加快速入口：** 首页直接展示"我有紧急事故需要处理"快速通道
3. **状态持久化：** 所有页面顶部显示全局进度条（引导模式下）

```mermaid
graph TD
    Portal[🏠 首页 Dashboard] --> Academy[📚 理论学院]
    Portal --> Lab[🔬 案例对比]
    Portal --> Sandbox[🤖 AI 实战]
    Portal --> Resources[📦 资源库]
    
    Portal -.紧急通道.-> QuickStart[⚡ 快速开始]
    QuickStart --> Sandbox
    
    Academy --> Theory1[CAPA 基础概念]
    Academy --> Theory2[5-Whys 方法论]
    Academy --> Theory3[根因分类树]
    
    Lab --> Filter[按语种/类型筛选]
    Filter --> SplitView[左右对比页]
    
    Sandbox --> NewSession[新建项目]
    Sandbox --> History[历史草稿]
    NewSession --> Chat[AI 对话界面]
    
    Resources --> Templates[报告模板]
    Resources --> Glossary[术语库]
    Resources --> Standards[质量标准文档]
```

### 2.2 页面规格表 (增强版)

| 页面 | 路由 | 关键组件 | 交互逻辑 | 数据依赖 |
|------|------|----------|----------|----------|
| **首页** | `/` | - 模式切换 Toggle<br>- 学习路径进度图<br>- 快速开始悬浮按钮 | - 引导模式下，未完成前置课程时，后续模块显示🔒<br>- 自主模式下，所有模块可点击 | `user_progress` 表 |
| **理论学院** | `/academy` | - 视频播放器（支持断点续播）<br>- 课后测验弹窗<br>- 学习笔记面板 | - 测验未通过不计入进度<br>- 支持 2 倍速播放 | `courses`, `quiz_results` |
| **案例对比** | `/lab?type={翻译\|DTP}` | - 多条件筛选器<br>- 案例卡片（显示难度标签） | - 筛选结果实时更新<br>- 支持收藏功能 | `cases` 表 |
| **对比详情** | `/lab/[id]` | - **核心：分屏组件**<br>- AI 批注气泡<br>- 版本切换按钮 | - 同步滚动<br>- 批注支持展开/折叠<br>- 版本切换带淡入动画 | `cases.bad_version`<br>`cases.good_version` |
| **AI 实战** | `/sandbox/[id]` | - **核心：双栏界面**<br>左：实时表单<br>右：对话框 | - AI 消息流式输出<br>- 表单字段自动填充带高亮<br>- 支持语音输入 | `sessions`, `messages` |
| **资源库** | `/resources` | - 文档预览组件<br>- 下载按钮<br>- 版本历史 | - 模板支持在线编辑<br>- 下载统计 | `documents` 表 |

---

## 3. 核心功能设计 (深度优化)

### 3.1 双轨学习模式

**技术实现：**
```typescript
// 用户状态管理
type UserMode = 'guided' | 'self-service';

interface UserProgress {
  mode: UserMode;
  completedModules: string[]; // ['academy', 'lab']
  currentStep: string; // 'academy.course-2'
}

// 导航权限控制
const canAccess = (module: string, userProgress: UserProgress): boolean => {
  if (userProgress.mode === 'self-service') return true;
  
  const prerequisites = {
    lab: ['academy'],
    sandbox: ['academy', 'lab']
  };
  
  return prerequisites[module]?.every(
    prereq => userProgress.completedModules.includes(prereq)
  ) ?? false;
};
```

### 3.2 分屏对比实验室 (技术细节)

**组件结构：**
```jsx
<SplitPane orientation="vertical">
  <Pane minSize="40%">
    <VersionToggle /> {/* 不合格 ⇄ 优秀 */}
    <CAPADocument content={currentVersion} />
  </Pane>
  
  <Pane minSize="30%">
    <AnnotationPanel 
      annotations={annotations}
      syncScroll={true}
    />
  </Pane>
</SplitPane>
```

**AI 批注示例数据结构：**
```json
{
  "annotations": [
    {
      "id": "ann-1",
      "target_section": "root_cause",
      "bad_version_comment": "❌ 仅列出'译员疏忽'，属于人为因素的表面原因。未探究为何译员会疏忽（培训不足？工作量过大？）",
      "good_version_comment": "✅ 深入分析到'缺乏术语库更新机制'，属于系统层面的根因，具备预防价值。",
      "severity": "critical"
    }
  ]
}
```

### 3.3 AI 引导式实战 (防呆设计)

**5-Whys 引擎工作流程：**

```mermaid
sequenceDiagram
    participant PM as 项目经理
    participant AI as AI 导师
    participant Form as CAPA 表单
    
    PM->>AI: 描述事故："客户投诉译文术语不一致"
    AI->>PM: 第一问："术语不一致的直接原因是什么？"
    PM->>AI: "译员没有使用术语库"
    
    Note over AI: 检测到浅层原因，继续追问
    
    AI->>PM: 第二问："为什么译员没有使用术语库？"
    PM->>AI: "译员不知道有术语库"
    
    AI->>PM: 第三问："为什么译员不知道？公司有相关培训吗？"
    PM->>AI: "有培训，但新译员入职培训不包含这部分"
    
    Note over AI: 触及流程层面，更新表单
    
    AI->>Form: 自动填充"根因"字段：<br>"入职培训流程缺失关键内容"
    AI->>PM: 建议："预防措施应针对培训流程进行改进，比如..."
```

**关键防呆机制：**

| 场景 | AI 干预策略 | 触发条件 |
|------|-------------|----------|
| PM 连续 3 次回答"不知道" | 提供引导性问题菜单 | `unknown_count >= 3` |
| 根因停留在"人为错误" | 强制要求继续追问 | 关键词检测："粗心"、"疏忽" |
| 5 分钟无输入 | 发送提醒："需要我提供参考案例吗？" | `idle_time > 300s` |
| 纠正措施与根因不匹配 | 弹出警告："您的措施似乎没有针对根本原因" | 语义相似度计算 |

**System Prompt 示例：**
```
你是 ECI 集团的资深质量管理专家，专注于本地化行业的 CAPA 分析。

核心原则：
1. 永远不接受"人为失误"作为最终根因
2. 引导用户深入 5 层"为什么"，直到触及流程、系统或资产层面
3. 每次对话后，明确告知用户当前分析到第几层

禁止行为：
- 不要直接给出答案，要通过提问启发思考
- 不要使用"这很好"等模糊评价，要具体指出问题

当用户输入包含以下关键词时，必须追问：
["粗心"、"疏忽"、"忘记"、"不认真"、"态度问题"]

每次确认一个结论后，告诉用户："我已将此内容同步到左侧表单的 [字段名] 中。"
```

---

## 4. 技术实现规格

### 4.1 技术栈决策理由

| 技术 | 选择原因 | 替代方案 |
|------|----------|----------|
| **Next.js 14 (App Router)** | - 服务端渲染提升首屏速度<br>- 内置 API 路由简化后端开发 | Remix (学习曲线陡) |
| **Tailwind + Shadcn UI** | - AI 代码生成友好<br>- 组件一致性高 | Material UI (包体积大) |
| **Supabase** | - Postgres 支持复杂查询<br>- 内置认证和实时订阅 | Firebase (NoSQL 不适合关系型数据) |
| **OpenAI GPT-4o** | - Function Calling 适合结构化输出<br>- 中文理解能力强 | Claude (API 限制多) |

### 4.2 数据模型 (完整版)

```sql
-- 用户表
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR(255) UNIQUE,
  mode VARCHAR(20) DEFAULT 'guided', -- 'guided' | 'self-service'
  created_at TIMESTAMP DEFAULT NOW()
);

-- 学习进度
CREATE TABLE user_progress (
  user_id UUID REFERENCES users(id),
  module VARCHAR(50), -- 'academy', 'lab', 'sandbox'
  status VARCHAR(20), -- 'locked', 'in_progress', 'completed'
  completed_at TIMESTAMP,
  PRIMARY KEY (user_id, module)
);

-- 案例库
CREATE TABLE cases (
  id UUID PRIMARY KEY,
  title VARCHAR(255),
  category VARCHAR(50), -- 'translation', 'dtp', 'engineering'
  difficulty VARCHAR(20), -- 'beginner', 'intermediate', 'advanced'
  bad_version JSONB, -- 存储完整的不合格报告
  good_version JSONB, -- 存储优秀报告
  annotations JSONB, -- AI 批注数组
  created_at TIMESTAMP DEFAULT NOW()
);

-- AI 实战会话
CREATE TABLE sessions (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  project_name VARCHAR(255),
  status VARCHAR(20), -- 'draft', 'completed', 'exported'
  generated_capa JSONB, -- 最终生成的 CAPA 报告
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- 对话记录
CREATE TABLE messages (
  id UUID PRIMARY KEY,
  session_id UUID REFERENCES sessions(id),
  role VARCHAR(20), -- 'user' | 'assistant' | 'system'
  content TEXT,
  metadata JSONB, -- 存储表单更新信息
  created_at TIMESTAMP DEFAULT NOW()
);

-- 资源文档
CREATE TABLE documents (
  id UUID PRIMARY KEY,
  title VARCHAR(255),
  type VARCHAR(50), -- 'template', 'glossary', 'standard'
  file_url VARCHAR(500),
  version VARCHAR(20),
  download_count INT DEFAULT 0
);
```

### 4.3 AI 集成架构

```typescript
// AI 服务封装
class CAPAMentor {
  private openai: OpenAI;
  
  async analyzeDepth(userInput: string): Promise<{
    currentDepth: number; // 1-5
    isShallow: boolean;
    suggestedQuestion: string;
  }> {
    // 使用 GPT-4o 评估当前分析深度
    const response = await this.openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: DEPTH_ANALYSIS_PROMPT },
        { role: "user", content: userInput }
      ],
      response_format: { type: "json_object" }
    });
    
    return JSON.parse(response.choices[0].message.content);
  }
  
  async syncToForm(conversation: Message[]): Promise<CAPAFormData> {
    // 从对话历史中提取结构化数据
    const response = await this.openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: FORM_EXTRACTION_PROMPT },
        ...conversation
      ],
      functions: [CAPA_FORM_SCHEMA], // Function Calling
      function_call: { name: "update_capa_form" }
    });
    
    return JSON.parse(
      response.choices[0].message.function_call.arguments
    );
  }
}
```

---

## 5. 开发路线图 (三阶段)

### Phase 1: MVP 核心功能 (4 周)

**目标：** 验证学习模式有效性

| 周次 | 交付物 | 验收标准 |
|------|--------|----------|
| W1 | 项目脚手架 + 路由 | - 所有页面可访问<br>- Shadcn UI 正常渲染 |
| W2 | 理论学院 + 案例列表 | - 至少 3 门课程可播放<br>- 10 个对比案例可查看 |
| W3 | 分屏对比组件 | - 版本切换流畅<br>- 批注气泡可交互 |
| W4 | AI 对话基础版 | - 能完成 5-Whys 引导<br>- 表单自动填充 |

**不包含：** 语音输入、PDF 导出、历史会话管理

### Phase 2: 增强体验 (3 周)

- 引导模式解锁逻辑
- 快速开始通道
- 报告导出功能
- 移动端适配

### Phase 3: 数据驱动优化 (持续)

- A/B 测试不同 AI Prompt
- 用户行为分析埋点
- 案例库扩充（目标 50+ 案例）

---

## 6. ECI 业务定制化

### 6.1 术语库集成

**需求：** AI 导师必须理解 ECI 特有术语

```json
{
  "eci_glossary": {
    "TM": "Translation Memory，翻译记忆库",
    "TB": "Term Base，术语库",
    "CAT": "Computer-Assisted Translation，计算机辅助翻译工具",
    "DTP": "Desktop Publishing，桌面出版",
    "LQA": "Language Quality Assurance，语言质量保证"
  }
}
```

**实现方式：** 在 System Prompt 中注入术语表

### 6.2 真实案例脱敏

**案例改编规则：**
- 客户名称替换为"客户 A/B/C"
- 具体项目号隐去
- 保留事故类型和根因分析逻辑

**示例案例类型：**
| 类别 | 典型场景 | 难度 |
|------|----------|------|
| 翻译错误 | 术语不一致导致客户投诉 | ⭐⭐ |
| DTP 失误 | 字体替换错误导致排版混乱 | ⭐⭐⭐ |
| 流程缺陷 | QA 检查清单缺失关键项 | ⭐⭐⭐⭐ |
| 工具设置 | Trados 过滤器设置错误导致漏译 | ⭐⭐⭐⭐⭐ |

---

## 7. 给 AI IDE 的提示词策略

### 首次对话 Prompt

```
我需要开发一个 CAPA 学习平台。这是完整的 PRD 文档：[粘贴此文档]

请先执行以下步骤：

1. **分析项目结构**
   - 识别所有页面路由
   - 列出需要创建的核心组件
   - 确认技术栈兼容性

2. **生成初始代码**
   - 使用 Next.js 14 App Router 创建项目
   - 安装 Shadcn UI 并初始化
   - 创建基础布局组件（包含侧边栏导航）

3. **数据库初始化**
   - 生成 Supabase 数据库迁移 SQL
   - 创建必要的 RLS (Row Level Security) 策略

完成后，告诉我下一步应该开发哪个功能模块。
```

### 分屏组件开发 Prompt

```
请开发 `/lab/[id]` 页面的核心分屏对比组件，要求：

功能需求：
- 左侧显示 CAPA 报告内容（支持版本切换）
- 右侧显示 AI 批注（气泡样式）
- 两侧支持同步滚动
- 版本切换带淡入动画（300ms）

技术约束：
- 使用 react-split-pane 或 Shadcn 的 ResizablePanel
- 批注数据从 Supabase cases.annotations 字段读取
- 状态管理使用 Zustand（如果需要）

请提供完整的组件代码，包括 TypeScript 类型定义。
```

### AI 对话功能 Prompt

```
请实现 `/sandbox/[id]` 的 AI 导师对话功能，关键要求：

1. **对话界面**
   - 右侧聊天窗口，支持流式输出
   - 左侧 CAPA 表单（5 个核心字段）
   - 消息自动滚动到底部

2. **AI 集成**
   - 使用 OpenAI SDK
   - System Prompt 包含 5-Whys 引导逻辑（见 PRD 第 3.3 节）
   - 当 AI 确认一个结论时，调用 syncToForm() 更新左侧表单

3. **防呆设计**
   - 检测"粗心"、"疏忽"等关键词，自动追问
   - 5 分钟无输入显示提示

请先写出伪代码逻辑，确认无误后再生成完整实现。
```

---

## 8. 测试与验收

### 8.1 功能测试清单

| 模块 | 测试场景 | 预期结果 |
|------|----------|----------|
| 首页 | 引导模式下点击未解锁模块 | 显示"需完成前置课程"提示 |
| 理论学院 | 测验不及格 | 不计入进度，可重新测试 |
| 对比实验室 | 切换版本 | 内容和批注同步更新，无闪烁 |
| AI 实战 | 输入"译员粗心" | AI 自动追问"为什么粗心" |
| 导出功能 | 点击"导出 PDF" | 生成符合 ECI 模板的文档 |

### 8.2 用户验收测试 (UAT)

**测试用户：** 招募 10 名不同级别的 PM

**测试任务：**
1. 完成理论学院全部课程
2. 对比分析 3 个案例
3. 使用 AI 沙盒完成一份真实项目的 CAPA

**成功标准：**
- 80% 用户能在 2 小时内完成培训
- AI 生成的报告质量达到"合格"评级
- 用户满意度 ≥ 4/5 分

---

## 9. 风险与缓解措施

| 风险 | 影响 | 缓解策略 |
|------|------|----------|
| OpenAI API 成本超预算 | 高 | - 设置每用户每日调用上限<br>- 使用 GPT-4o-mini 降级方案 |
| AI 输出不符合预期 | 中 | - 多版本 Prompt 并行 A/B 测试<br>- 人工审核机制 |
| 用户不愿切换到引导模式 | 中 | - 默认自主模式<br>- 通过数据证明引导模式效果更好 |
| 案例库版权问题 | 低 | - 所有案例经法务审核<br>- 客户信息完全脱敏 |

---

## 10. 附录

### A. 参考资料

- [ISO 9001:2015 质量管理体系标准](https://www.iso.org/standard/62085.html)
- [5 Whys Analysis Guide (ASQ)](https://asq.org/quality-resources/five-whys)
- ECI 内部质量手册 v2.3

### B. 术语表

| 术语 | 定义 |
|------|------|
| CAPA | Corrective and Preventive Action，纠正与预防措施 |
| RCA | Root Cause Analysis，根本原因分析 |
| 5-Whys | 通过连续追问"为什么"来发现根本原因的方法 |
| PRD | Product Requirements Document，产品需求文档 |

---

**文档版本：** V4.0  
**最后更新：** 2026-02-26  
**作者：** ECI 产品团队 & Claude  
**审核状态：** ✅ 已优化，可直接用于开发

---
