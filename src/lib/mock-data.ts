import type {
  UserProgress,
  Course,
  CaseItem,
  CaseDetail,
  SandboxSession,
  ChatMessage,
  Resource,
} from "@/types";

export const mockUserProgress: UserProgress = {
  mode: "guided",
  completedModules: ["academy"],
  currentStep: "case-study",
};

export const mockCourses: Course[] = [
  {
    id: "course-1",
    title: "CAPA 基础入门",
    description:
      "了解 CAPA（纠正与预防措施）的核心概念、流程框架及其在本地化行业中的应用价值。",
    duration: "15 分钟",
    status: "completed",
    order: 1,
  },
  {
    id: "course-2",
    title: "5-Whys 分析方法论",
    description:
      "掌握 5-Whys 根因分析法，学习如何通过逐层追问找到问题的真正根因，而非停留在表面现象。",
    duration: "20 分钟",
    status: "in_progress",
    order: 2,
  },
  {
    id: "course-3",
    title: "根因分类树与纠正措施设计",
    description:
      "学习使用根因分类树对问题进行系统归类，并针对不同类型的根因设计有效的纠正与预防措施。",
    duration: "25 分钟",
    status: "locked",
    order: 3,
  },
];

export const mockCases: CaseItem[] = [
  {
    id: "case-1",
    title: "术语不一致导致客户投诉",
    category: "translation",
    difficulty: 3,
    description:
      "某大型软件本地化项目中，同一术语在不同模块中被翻译为不同的中文表达，导致终端用户困惑并引发客户正式投诉。",
    tags: ["术语管理", "一致性", "客户投诉"],
  },
  {
    id: "case-2",
    title: "DTP 排版截断与格式错乱",
    category: "dtp",
    difficulty: 2,
    description:
      "市场宣传手册在中文排版后出现文字截断和格式错乱，原因是未考虑中文字符扩展率，导致交付延迟。",
    tags: ["DTP", "排版", "字符扩展"],
  },
  {
    id: "case-3",
    title: "翻译流程缺陷导致漏译",
    category: "translation",
    difficulty: 4,
    description:
      "由于项目流程中缺少完整性检查环节，一批法律文件中有多个段落被遗漏翻译，直到客户审校阶段才被发现。",
    tags: ["流程缺陷", "漏译", "质量检查"],
  },
  {
    id: "case-4",
    title: "CAT 工具配置错误引发标签丢失",
    category: "engineering",
    difficulty: 3,
    description:
      "工程师在配置 CAT 工具过滤器时参数设置错误，导致大量 XML 标签在翻译过程中丢失，文件无法正常解析。",
    tags: ["CAT 工具", "标签", "工程配置"],
  },
];

export const mockCaseDetail: CaseDetail = {
  id: "case-1",
  title: "术语不一致导致客户投诉",
  category: "translation",
  difficulty: 3,
  description:
    "某大型软件本地化项目中，同一术语在不同模块中被翻译为不同的中文表达，导致终端用户困惑并引发客户正式投诉。",
  tags: ["术语管理", "一致性", "客户投诉"],
  badVersion: {
    incident:
      "客户反馈翻译有问题。",
    immediateAction:
      "安排译员修改翻译。",
    rootCause:
      "译员翻译不够仔细。",
    correctiveAction:
      "要求译员以后认真翻译。",
    preventiveAction:
      "加强译员培训。",
  },
  goodVersion: {
    incident:
      "在 v3.2 软件本地化项目中，核心术语「Dashboard」在用户界面模块中被译为「仪表盘」，而在帮助文档中被译为「控制面板」，导致终端用户在 2024 年 1 月提交 12 起支持工单，客户于 1 月 15 日发出正式投诉函。",
    immediateAction:
      "1) 24 小时内完成全项目术语检索，识别出 37 处不一致术语；2) 与客户确认统一术语表并获得书面批准；3) 48 小时内完成所有不一致术语的修正并交付热修复版本。",
    rootCause:
      "1) 项目启动阶段未建立经客户确认的术语表（流程缺陷）；2) CAT 工具中未启用术语库强制检查功能（工具配置缺陷）；3) 审校环节缺少跨模块术语一致性检查步骤（质量控制缺陷）。",
    correctiveAction:
      "1) 在 CAT 工具中导入经客户确认的术语库并启用强制匹配；2) 在审校 checklist 中增加「跨模块术语一致性验证」步骤；3) 对本项目所有历史交付物进行术语一致性回溯检查。",
    preventiveAction:
      "1) 更新项目启动 SOP，将「术语表建立与客户确认」设为必选门控步骤；2) 所有项目的 CAT 工具模板默认启用术语库强制检查；3) 每季度进行一次跨项目术语管理审计。",
  },
  annotations: [
    {
      id: "ann-1",
      targetSection: "incident",
      badVersionComment:
        "描述过于模糊，缺少项目名称、具体术语、影响范围和时间线等关键信息，无法用于后续分析。",
      goodVersionComment:
        "包含项目版本、具体术语示例、影响数据（12 起工单）和精确时间线，为根因分析提供了充分的事实基础。",
      severity: "critical",
    },
    {
      id: "ann-2",
      targetSection: "rootCause",
      badVersionComment:
        "「译员不够仔细」是表面归因，未深入分析系统性原因，无法指导有效的纠正措施设计。",
      goodVersionComment:
        "从流程、工具、质量控制三个维度识别了系统性根因，每条根因都可直接对应具体的纠正措施。",
      severity: "critical",
    },
    {
      id: "ann-3",
      targetSection: "preventiveAction",
      badVersionComment:
        "「加强培训」过于笼统，缺乏可执行性和可衡量性，无法有效防止问题复发。",
      goodVersionComment:
        "提出了 SOP 更新、工具模板配置、定期审计三项具体措施，均可量化跟踪执行效果。",
      severity: "major",
    },
  ],
};

export const mockSessions: SandboxSession[] = [
  {
    id: "session-1",
    projectName: "网站本地化术语错误 CAPA",
    status: "draft",
    createdAt: "2024-12-10T09:30:00Z",
    updatedAt: "2024-12-10T10:15:00Z",
  },
  {
    id: "session-2",
    projectName: "手册排版问题 CAPA",
    status: "completed",
    createdAt: "2024-12-08T14:00:00Z",
    updatedAt: "2024-12-09T11:30:00Z",
  },
];

export const mockMessages: ChatMessage[] = [
  {
    id: "msg-1",
    role: "system",
    content: "欢迎使用 CAPA 智能助手。我将引导你使用 5-Whys 方法分析问题的根本原因。请先描述你遇到的问题。",
    timestamp: "2024-12-10T09:30:00Z",
  },
  {
    id: "msg-2",
    role: "user",
    content: "我们的软件本地化项目中，同一个术语在不同模块里翻译不一致，客户投诉了。",
    timestamp: "2024-12-10T09:30:45Z",
  },
  {
    id: "msg-3",
    role: "assistant",
    content:
      "好的，我们开始第一个 Why。\n\nWhy 1: 为什么同一术语在不同模块中翻译不一致？",
    timestamp: "2024-12-10T09:31:00Z",
    metadata: { currentDepth: 1 },
  },
  {
    id: "msg-4",
    role: "user",
    content: "因为不同模块是由不同的译员翻译的，他们各自选择了不同的译法。",
    timestamp: "2024-12-10T09:32:00Z",
  },
  {
    id: "msg-5",
    role: "assistant",
    content:
      "明白了。\n\nWhy 2: 为什么不同译员会选择不同的译法？是否有统一的术语表供参考？",
    timestamp: "2024-12-10T09:32:15Z",
    metadata: { currentDepth: 2 },
  },
  {
    id: "msg-6",
    role: "user",
    content: "项目开始时没有建立统一的术语表，也没有在 CAT 工具里配置术语库。",
    timestamp: "2024-12-10T09:33:00Z",
    metadata: {
      formUpdate: {
        rootCause: "项目启动阶段未建立术语表，CAT 工具未配置术语库。",
      },
      currentDepth: 2,
    },
  },
];

export const mockResources: Resource[] = [
  {
    id: "res-1",
    title: "CAPA 报告标准模板",
    type: "template",
    description:
      "适用于本地化行业的 CAPA 报告模板，包含事件描述、根因分析、纠正措施和预防措施等完整字段。",
    fileUrl: "/resources/capa-report-template.xlsx",
    version: "2.1",
    downloadCount: 328,
  },
  {
    id: "res-2",
    title: "本地化行业 CAPA 术语表",
    type: "glossary",
    description:
      "涵盖 CAPA 流程中常用的中英文术语对照，包括根因分类、质量指标、流程节点等核心词汇。",
    fileUrl: "/resources/capa-glossary.pdf",
    version: "1.3",
    downloadCount: 215,
  },
  {
    id: "res-3",
    title: "ISO 9001 质量管理快速指南",
    type: "standard",
    description:
      "面向本地化从业者的 ISO 9001 精简指南，重点解读与 CAPA 相关的条款要求及实施要点。",
    fileUrl: "/resources/iso9001-quick-guide.pdf",
    version: "1.0",
    downloadCount: 189,
  },
  {
    id: "res-4",
    title: "本地化 QA 检查清单",
    type: "template",
    description:
      "覆盖翻译、DTP、工程等环节的质量检查清单，可直接用于项目交付前的最终质量验证。",
    fileUrl: "/resources/qa-checklist.xlsx",
    version: "3.0",
    downloadCount: 412,
  },
];
