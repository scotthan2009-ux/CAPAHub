"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import {
  ArrowLeft,
  Play,
  Clock,
  CheckCircle,
  XCircle,
  FileText,
  BookOpen,
  PenLine,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface QuizQuestion {
  question: string;
  options: string[];
  answer: number;
}

interface CourseData {
  id: string;
  title: string;
  description: string;
  duration: string;
  keyPoints: string[];
  quiz: QuizQuestion[];
}

const coursesData: Record<string, CourseData> = {
  "capa-basics": {
    id: "capa-basics",
    title: "CAPA 基础入门",
    description:
      "了解 CAPA 的核心概念、流程框架及其在本地化行业中的应用价值",
    duration: "15 分钟",
    keyPoints: [
      "CAPA（纠正与预防措施）的定义与核心理念",
      "CAPA 的标准流程：识别、分析、制定措施、实施、验证",
      "CAPA 与 ISO 9001 质量管理体系的关系",
      "CAPA 在本地化与翻译行业中的实际应用场景",
    ],
    quiz: [
      {
        question: "CAPA 的全称是什么？",
        options: [
          "Corrective And Preventive Action（纠正与预防措施）",
          "Central Analysis and Process Automation（中央分析与流程自动化）",
          "Continuous Audit and Performance Assessment（持续审计与绩效评估）",
        ],
        answer: 0,
      },
      {
        question: "以下哪项是 CAPA 流程的正确步骤顺序？",
        options: [
          "实施 → 识别 → 验证 → 分析",
          "识别 → 分析 → 制定措施 → 实施 → 验证",
          "分析 → 制定措施 → 识别 → 实施",
        ],
        answer: 1,
      },
      {
        question: "CAPA 与哪个 ISO 标准密切相关？",
        options: ["ISO 14001", "ISO 9001", "ISO 27001"],
        answer: 1,
      },
    ],
  },
  "five-whys": {
    id: "five-whys",
    title: "5-Whys 分析方法论",
    description:
      "掌握 5-Whys 根因分析法，学习如何逐层追问找到问题的真正根因",
    duration: "20 分钟",
    keyPoints: [
      "5-Whys 方法的起源与丰田生产系统的关系",
      "5-Whys 的核心方法论：逐层追问因果链",
      "常见陷阱：过早停止追问、偏离因果链、主观臆断",
      "实践技巧：结合数据验证、多角度追问、团队协作分析",
    ],
    quiz: [
      {
        question: "5-Whys 分析法的主要目的是什么？",
        options: [
          "快速找到责任人",
          "逐层追问找到问题的根本原因",
          "统计问题出现的频率",
        ],
        answer: 1,
      },
      {
        question: "5-Whys 中的'5'代表什么含义？",
        options: [
          "必须恰好问 5 次为什么",
          "建议追问的大致深度，实际次数可多可少",
          "需要 5 个人参与分析",
        ],
        answer: 1,
      },
      {
        question: "以下哪项是 5-Whys 分析中的常见错误？",
        options: [
          "结合数据进行验证",
          "在找到表面原因后就停止追问",
          "多角度思考问题",
        ],
        answer: 1,
      },
    ],
  },
  "root-cause-tree": {
    id: "root-cause-tree",
    title: "根因分类树与纠正措施设计",
    description:
      "学习使用根因分类树对问题进行系统归类，并设计有效的纠正与预防措施",
    duration: "25 分钟",
    keyPoints: [
      "根因分类树的结构与构建方法",
      "常见根因类别：人员、流程、技术、环境、管理",
      "纠正措施（Corrective）与预防措施（Preventive）的区别与联系",
      "有效措施的设计原则：具体、可执行、可验证、可持续",
    ],
    quiz: [
      {
        question: "以下哪项不属于常见的根因类别？",
        options: ["人员因素", "流程缺陷", "项目利润率"],
        answer: 2,
      },
      {
        question: "纠正措施与预防措施的主要区别是什么？",
        options: [
          "纠正措施针对已发生的问题，预防措施防止问题再次发生",
          "纠正措施比预防措施更重要",
          "两者没有区别，只是叫法不同",
        ],
        answer: 0,
      },
      {
        question: "以下哪项是有效措施设计的原则？",
        options: [
          "尽量模糊以保持灵活性",
          "具体、可执行、可验证、可持续",
          "只需要领导审批即可",
        ],
        answer: 1,
      },
    ],
  },
};

export default function CourseDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const course = coursesData[id];

  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<number, number>
  >({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (id) {
      const saved = localStorage.getItem(`academy-notes-${id}`);
      if (saved) setNotes(saved);
    }
  }, [id]);

  if (!course) {
    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-black">
        <div className="mx-auto max-w-3xl px-6 py-16 text-center">
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
            课程未找到
          </h1>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">
            请返回学院页面选择课程
          </p>
          <Link href="/academy">
            <Button variant="outline" className="mt-6">
              <ArrowLeft className="mr-1.5 h-4 w-4" />
              返回学院
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleSelectAnswer = (questionIndex: number, optionIndex: number) => {
    if (submitted) return;
    setSelectedAnswers((prev) => ({ ...prev, [questionIndex]: optionIndex }));
  };

  const handleSubmitQuiz = () => {
    let correct = 0;
    course.quiz.forEach((q, i) => {
      if (selectedAnswers[i] === q.answer) correct++;
    });
    setScore(correct);
    setSubmitted(true);
  };

  const handleRetry = () => {
    setSelectedAnswers({});
    setSubmitted(false);
    setScore(0);
  };

  const handleSaveNotes = () => {
    localStorage.setItem(`academy-notes-${id}`, notes);
  };

  const passed = score >= 2;

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <div className="mx-auto max-w-3xl px-6 py-16">
        {/* Back Button */}
        <Link href="/academy">
          <Button variant="ghost" className="mb-6 -ml-2">
            <ArrowLeft className="mr-1.5 h-4 w-4" />
            返回学院
          </Button>
        </Link>

        {/* Course Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            {course.title}
          </h1>
          <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">
            {course.description}
          </p>
          <Badge variant="secondary" className="mt-3">
            <Clock className="mr-1.5 h-3.5 w-3.5" />
            {course.duration}
          </Badge>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="content">
          <TabsList className="w-full">
            <TabsTrigger value="content" className="flex-1">
              <BookOpen className="mr-1.5 h-4 w-4" />
              课程内容
            </TabsTrigger>
            <TabsTrigger value="quiz" className="flex-1">
              <FileText className="mr-1.5 h-4 w-4" />
              课后测验
            </TabsTrigger>
            <TabsTrigger value="notes" className="flex-1">
              <PenLine className="mr-1.5 h-4 w-4" />
              学习笔记
            </TabsTrigger>
          </TabsList>

          {/* Tab 1: Course Content */}
          <TabsContent value="content" className="mt-6">
            <Card>
              <CardContent className="pt-6">
                {/* Video Placeholder */}
                <div className="flex h-64 flex-col items-center justify-center rounded-lg bg-zinc-200 dark:bg-zinc-800">
                  <Play className="h-12 w-12 text-zinc-400 dark:text-zinc-500" />
                  <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400">
                    视频内容加载中...
                  </p>
                </div>

                {/* Key Points */}
                <div className="mt-8">
                  <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                    课程大纲
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {course.keyPoints.map((point, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-sm text-zinc-700 dark:text-zinc-300"
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                          {index + 1}
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab 2: Quiz */}
          <TabsContent value="quiz" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">课后测验</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {course.quiz.map((q, qIndex) => (
                  <div key={qIndex}>
                    <p className="mb-3 font-medium text-zinc-900 dark:text-zinc-50">
                      {qIndex + 1}. {q.question}
                    </p>
                    <div className="space-y-2">
                      {q.options.map((option, oIndex) => {
                        const isSelected = selectedAnswers[qIndex] === oIndex;
                        const isCorrect = q.answer === oIndex;

                        let optionClass =
                          "cursor-pointer rounded-lg border p-3 text-sm transition-colors";
                        if (submitted) {
                          if (isCorrect) {
                            optionClass = cn(
                              optionClass,
                              "border-green-300 bg-green-50 text-green-800 dark:border-green-700 dark:bg-green-950 dark:text-green-300"
                            );
                          } else if (isSelected && !isCorrect) {
                            optionClass = cn(
                              optionClass,
                              "border-red-300 bg-red-50 text-red-800 dark:border-red-700 dark:bg-red-950 dark:text-red-300"
                            );
                          } else {
                            optionClass = cn(
                              optionClass,
                              "border-zinc-200 text-zinc-500 dark:border-zinc-700 dark:text-zinc-400"
                            );
                          }
                        } else {
                          optionClass = cn(
                            optionClass,
                            isSelected
                              ? "border-primary bg-primary/5 text-zinc-900 dark:text-zinc-50"
                              : "border-zinc-200 text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:bg-zinc-800"
                          );
                        }

                        return (
                          <div
                            key={oIndex}
                            className={optionClass}
                            onClick={() =>
                              handleSelectAnswer(qIndex, oIndex)
                            }
                          >
                            {option}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}

                {/* Submit / Result */}
                {!submitted ? (
                  <Button
                    onClick={handleSubmitQuiz}
                    disabled={
                      Object.keys(selectedAnswers).length < course.quiz.length
                    }
                    className="w-full"
                  >
                    提交答案
                  </Button>
                ) : (
                  <div className="space-y-4">
                    <div
                      className={cn(
                        "flex items-center gap-3 rounded-lg p-4",
                        passed
                          ? "bg-green-50 text-green-800 dark:bg-green-950 dark:text-green-300"
                          : "bg-red-50 text-red-800 dark:bg-red-950 dark:text-red-300"
                      )}
                    >
                      {passed ? (
                        <CheckCircle className="h-5 w-5 shrink-0" />
                      ) : (
                        <XCircle className="h-5 w-5 shrink-0" />
                      )}
                      <div>
                        <p className="font-semibold">
                          {passed
                            ? "恭喜通过！"
                            : "未通过，请重新学习后再试"}
                        </p>
                        <p className="text-sm">
                          得分：{score} / {course.quiz.length}
                        </p>
                      </div>
                    </div>
                    {!passed && (
                      <Button
                        variant="outline"
                        onClick={handleRetry}
                        className="w-full"
                      >
                        重新作答
                      </Button>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tab 3: Notes */}
          <TabsContent value="notes" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">学习笔记</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  placeholder="在此记录你的学习笔记..."
                  className="min-h-[200px]"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
                <Button onClick={handleSaveNotes} className="w-full">
                  保存笔记
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
