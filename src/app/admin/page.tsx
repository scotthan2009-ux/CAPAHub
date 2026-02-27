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
import { useAuth } from "@/lib/auth-context";
import { cn } from "@/lib/utils";
import {
  Users,
  BookOpen,
  FileCheck,
  Activity,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";

const overviewStats = [
  {
    label: "注册用户",
    value: "24",
    unit: "人",
    change: "↑ 3 本月新增",
    icon: Users,
  },
  {
    label: "课程完成率",
    value: "68%",
    unit: "",
    change: "↑ 12% 较上月",
    icon: BookOpen,
  },
  {
    label: "平均报告质量",
    value: "4.2/5",
    unit: "",
    change: "↑ 0.3 较上月",
    icon: FileCheck,
  },
  {
    label: "活跃用户",
    value: "18",
    unit: "人",
    change: "本周",
    icon: Activity,
  },
];

const progressData = [
  { name: "CAPA 基础入门", percent: 92, done: 22, total: 24 },
  { name: "5-Whys 方法论", percent: 67, done: 16, total: 24 },
  { name: "根因分类树", percent: 38, done: 9, total: 24 },
];

const trendData = [
  { month: "9月", score: 3.2 },
  { month: "10月", score: 3.5 },
  { month: "11月", score: 3.8 },
  { month: "12月", score: 4.0 },
  { month: "1月", score: 4.1 },
  { month: "2月", score: 4.2 },
];

const recentActivities = [
  { user: "李华", action: "完成课程「CAPA 基础入门」", time: "2 小时前", status: "✅ 完成" },
  { user: "王芳", action: "提交 CAPA 报告", time: "3 小时前", status: "📝 待审核" },
  { user: "陈伟", action: "开始课程「5-Whys 方法论」", time: "5 小时前", status: "🔵 进行中" },
  { user: "赵丽", action: "完成案例对比分析", time: "1 天前", status: "✅ 完成" },
  { user: "刘强", action: "AI 实战沙盒练习", time: "1 天前", status: "🔵 进行中" },
  { user: "孙婷", action: "下载 CAPA 报告模板", time: "2 天前", status: "✅ 完成" },
];


const MAX_SCORE = 5;

export default function AdminPage() {
  const { isAdmin } = useAuth();

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-black">
        <div className="mx-auto max-w-3xl px-6 py-16 text-center">
          <p className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
            ⚠️ 无权访问
          </p>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">
            此页面仅管理员可见
          </p>
          <Link
            href="/"
            className="mt-6 inline-block text-primary underline underline-offset-4 hover:text-primary/80"
          >
            返回首页
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <div className="mx-auto max-w-5xl px-6 py-16">
        {/* Page Header */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            📊 数据总览
          </h1>
          <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">
            查看平台学习数据与用户分析
          </p>
        </div>

        {/* Overview Stat Cards */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {overviewStats.map((stat) => (
            <Card key={stat.label}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardDescription>{stat.label}</CardDescription>
                <stat.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {stat.value}
                  {stat.unit && (
                    <span className="ml-1 text-base font-normal text-muted-foreground">
                      {stat.unit}
                    </span>
                  )}
                </div>
                <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                  <ArrowUpRight className="h-3 w-3 text-green-500" />
                  {stat.change}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts Section */}
        <div className="mb-8 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {/* Learning Progress Distribution */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <BookOpen className="h-4 w-4" />
                学习进度分布
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-5">
                {progressData.map((item) => (
                  <div key={item.name} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{item.name}</span>
                      <span className="text-muted-foreground">
                        {item.done}/{item.total} 人
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-secondary">
                        <div
                          className="h-full rounded-full bg-primary transition-all"
                          style={{ width: `${item.percent}%` }}
                        />
                      </div>
                      <span className="w-10 text-right text-xs font-medium text-muted-foreground">
                        {item.percent}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* CAPA Report Quality Trend */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <TrendingUp className="h-4 w-4" />
                CAPA 报告质量趋势
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end justify-between gap-3 pt-4">
                {trendData.map((item) => (
                  <div
                    key={item.month}
                    className="flex flex-1 flex-col items-center gap-1.5"
                  >
                    <span className="text-xs font-medium">{item.score}</span>
                    <div
                      className={cn(
                        "w-full rounded-t-md bg-primary transition-all"
                      )}
                      style={{
                        height: `${(item.score / MAX_SCORE) * 120}px`,
                      }}
                    />
                    <span className="text-xs text-muted-foreground">
                      {item.month}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Activity className="h-4 w-4" />
              最近学习活动
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-left text-muted-foreground">
                    <th className="pb-3 pr-4 font-medium">用户</th>
                    <th className="pb-3 pr-4 font-medium">活动</th>
                    <th className="pb-3 pr-4 font-medium">时间</th>
                    <th className="pb-3 font-medium">状态</th>
                  </tr>
                </thead>
                <tbody>
                  {recentActivities.map((activity, index) => (
                    <tr
                      key={index}
                      className="border-b last:border-0"
                    >
                      <td className="py-3 pr-4 font-medium">
                        {activity.user}
                      </td>
                      <td className="py-3 pr-4">{activity.action}</td>
                      <td className="py-3 pr-4 text-muted-foreground">
                        {activity.time}
                      </td>
                      <td className="py-3">
                        <Badge
                          variant="outline"
                          className={cn(
                            activity.status.includes("完成") &&
                              "border-green-200 bg-green-50 text-green-700",
                            activity.status.includes("待审核") &&
                              "border-yellow-200 bg-yellow-50 text-yellow-700",
                            activity.status.includes("进行中") &&
                              "border-blue-200 bg-blue-50 text-blue-700"
                          )}
                        >
                          {activity.status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
