"use client";

import Link from "next/link";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import {
  BookOpen,
  FlaskConical,
  Bot,
  Clock,
  CheckCircle,
  Lock,
  Zap,
  ArrowRight,
} from "lucide-react";
import { useLearning } from "@/lib/learning-context";

const LEARNING_STEPS = [
  {
    key: "academy",
    icon: BookOpen,
    title: "理论学院",
    description: "CAPA 基础理论与流程规范",
  },
  {
    key: "lab",
    icon: FlaskConical,
    title: "案例对比",
    description: "真实案例分析与对比练习",
  },
  {
    key: "sandbox",
    icon: Bot,
    title: "AI 实战",
    description: "AI 辅助 CAPA 报告撰写",
  },
];

function StatusIndicator({ status }: { status: "completed" | "in_progress" | "locked" }) {
  switch (status) {
    case "completed":
      return (
        <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
          <CheckCircle className="mr-1 h-3 w-3" />
          已完成
        </Badge>
      );
    case "in_progress":
      return (
        <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">
          <div className="mr-1 h-3 w-3 animate-pulse rounded-full bg-blue-500" />
          进行中
        </Badge>
      );
    case "locked":
      return (
        <Badge variant="secondary" className="text-muted-foreground">
          <Lock className="mr-1 h-3 w-3" />
          未解锁
        </Badge>
      );
  }
}

export default function Home() {
  const { mode, completedModules, toggleMode, getModuleStatus } = useLearning();

  const totalSteps = LEARNING_STEPS.length;
  const completedCount = LEARNING_STEPS.filter(
    (s) => completedModules.includes(s.key)
  ).length;
  const progressPercent = Math.round((completedCount / totalSteps) * 100);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">欢迎回来 👋</h1>
          <p className="mt-1 text-muted-foreground">
            继续你的 CAPA 学习之旅，今天也要加油哦
          </p>
        </div>
        <div className="flex items-center gap-3 rounded-lg border bg-card px-4 py-2">
          <span className={`text-sm ${mode === "guided" ? "font-medium" : "text-muted-foreground"}`}>
            引导模式
          </span>
          <Switch
            checked={mode === "self-service"}
            onCheckedChange={toggleMode}
          />
          <span className={`text-sm ${mode === "self-service" ? "font-medium" : "text-muted-foreground"}`}>
            自主模式
          </span>
        </div>
      </div>

      {/* Learning Progress */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">
            {mode === "guided" ? "引导模式下的学习路径" : "自主模式 — 所有模块已解锁"}
          </h2>
          <span className="text-sm text-muted-foreground">
            总进度 {progressPercent}%
          </span>
        </div>
        <Progress value={progressPercent} className="h-2" />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {LEARNING_STEPS.map((step, index) => {
            const Icon = step.icon;
            const status = getModuleStatus(step.key);
            return (
              <Card
                key={step.key}
                className={status === "locked" ? "opacity-60" : ""}
              >
                <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                        status === "completed"
                          ? "bg-green-100 text-green-600"
                          : status === "in_progress"
                            ? "bg-blue-100 text-blue-600"
                            : "bg-muted text-muted-foreground"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <CardTitle className="text-base">
                        <span className="mr-2 text-muted-foreground">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        {step.title}
                      </CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="mb-3">
                    {step.description}
                  </CardDescription>
                  <StatusIndicator status={status} />
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Quick Stats */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">学习概览</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { icon: BookOpen, label: "已完成课程", value: `${completedCount}/${totalSteps}` },
            { icon: FlaskConical, label: "案例分析", value: completedModules.includes("lab") ? "4/4" : "0/4" },
            { icon: Bot, label: "AI 实战", value: completedModules.includes("sandbox") ? "3 次" : "0 次" },
            { icon: Clock, label: "学习时长", value: `${(completedCount * 1.5).toFixed(1)} 小时` },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.label}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {stat.label}
                  </CardTitle>
                  <Icon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Quick Start */}
      <section>
        <Link href="/sandbox/new">
          <Card className="group cursor-pointer border-orange-200 bg-gradient-to-r from-orange-50 to-amber-50 transition-shadow hover:shadow-md dark:border-orange-900 dark:from-orange-950/30 dark:to-amber-950/30">
            <CardContent className="flex items-center justify-between p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 dark:bg-orange-900/50">
                  <Zap className="h-6 w-6 text-orange-600" />
                </div>
                <div>
                  <p className="text-lg font-semibold">
                    ⚡ 我有紧急事故需要处理
                  </p>
                  <p className="text-sm text-muted-foreground">
                    立即进入 AI 辅助沙盒，快速生成 CAPA 报告
                  </p>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1" />
            </CardContent>
          </Card>
        </Link>
      </section>
    </div>
  );
}
