"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth-context";
import { cn } from "@/lib/utils";
import {
  ArrowLeft,
  BookOpen,
  FlaskConical,
  Bot,
  Clock,
  FileCheck,
  CheckCircle,
  Circle,
} from "lucide-react";

const mockUsers = [
  { id: "u1", name: "张明", email: "zhangming@eci.com", role: "admin", progress: 100, reports: 12, lastActive: "刚刚" },
  { id: "u2", name: "李华", email: "lihua@eci.com", role: "user", progress: 67, reports: 3, lastActive: "2 小时前" },
  { id: "u3", name: "王芳", email: "wangfang@eci.com", role: "user", progress: 45, reports: 2, lastActive: "3 小时前" },
  { id: "u4", name: "陈伟", email: "chenwei@eci.com", role: "user", progress: 33, reports: 1, lastActive: "5 小时前" },
  { id: "u5", name: "赵丽", email: "zhaoli@eci.com", role: "user", progress: 80, reports: 5, lastActive: "1 天前" },
  { id: "u6", name: "刘强", email: "liuqiang@eci.com", role: "user", progress: 20, reports: 0, lastActive: "1 天前" },
  { id: "u7", name: "孙婷", email: "sunting@eci.com", role: "user", progress: 55, reports: 2, lastActive: "2 天前" },
  { id: "u8", name: "周杰", email: "zhoujie@eci.com", role: "admin", progress: 90, reports: 8, lastActive: "3 天前" },
];

const courseProgress = [
  { name: "CAPA 基础入门", status: "completed", score: "3/3", date: "2024-10-01" },
  { name: "5-Whys 方法论", status: "completed", score: "2/3", date: "2024-10-15" },
  { name: "根因分类树", status: "in-progress", progress: 60, score: "-", date: "-" },
];

const capaReports = [
  { name: "网站本地化术语错误", date: "2024-12-10", depth: "5 层", quality: "4.5/5", status: "✅ 已完成" },
  { name: "手册排版问题", date: "2024-12-08", depth: "4 层", quality: "3.8/5", status: "✅ 已完成" },
  { name: "CAT 工具配置错误", date: "2024-12-15", depth: "3 层", quality: "-", status: "📝 草稿" },
];

const timeline = [
  { time: "2024-12-15 14:30", text: "创建了新的 CAPA 报告「CAT 工具配置错误」" },
  { time: "2024-12-10 16:00", text: "完成了 CAPA 报告「网站本地化术语错误」" },
  { time: "2024-10-15 10:20", text: "完成课程「5-Whys 方法论」测验" },
  { time: "2024-10-01 09:15", text: "完成课程「CAPA 基础入门」测验" },
  { time: "2024-09-15 08:00", text: "注册加入 CAPAHub 平台" },
];

const avatarColors = [
  "bg-blue-500", "bg-green-500", "bg-purple-500", "bg-orange-500",
  "bg-pink-500", "bg-teal-500", "bg-indigo-500", "bg-red-500",
];

export default function UserDetailPage() {
  const { isAdmin } = useAuth();
  const params = useParams();
  const userId = params.id as string;

  const userIndex = mockUsers.findIndex((u) => u.id === userId);
  const user = mockUsers[userIndex];

  if (!isAdmin) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Card className="max-w-md text-center">
          <CardHeader>
            <CardTitle className="text-xl">🚫 无权访问</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              仅管理员可以访问用户管理页面，请联系管理员获取权限。
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="space-y-6">
        <Link href="/admin/users">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="mr-1 h-4 w-4" />
            返回用户列表
          </Button>
        </Link>
        <div className="flex min-h-[40vh] items-center justify-center">
          <p className="text-lg text-muted-foreground">用户不存在</p>
        </div>
      </div>
    );
  }

  const colorClass = avatarColors[userIndex % avatarColors.length];

  return (
    <div className="space-y-8">
      {/* Back Button */}
      <Link href="/admin/users">
        <Button variant="ghost" size="sm">
          <ArrowLeft className="mr-1 h-4 w-4" />
          返回用户列表
        </Button>
      </Link>

      {/* User Profile Header */}
      <Card>
        <CardContent className="flex items-center gap-5 p-6">
          <div
            className={cn(
              "flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-xl font-bold text-white",
              colorClass
            )}
          >
            {user.name[0]}
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-bold">{user.name}</h2>
              <Badge variant={user.role === "admin" ? "default" : "secondary"}>
                {user.role === "admin" ? "管理员" : "普通用户"}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">{user.email}</p>
            <p className="text-xs text-muted-foreground">加入时间: 2024-09-15</p>
          </div>
        </CardContent>
      </Card>

      {/* Learning Stats */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="flex flex-col items-center gap-2 p-5">
            <BookOpen className="h-6 w-6 text-blue-500" />
            <p className="text-xs text-muted-foreground">课程完成</p>
            <p className="text-xl font-bold">2/3</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex flex-col items-center gap-2 p-5">
            <FlaskConical className="h-6 w-6 text-purple-500" />
            <p className="text-xs text-muted-foreground">案例分析</p>
            <p className="text-xl font-bold">3/4</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex flex-col items-center gap-2 p-5">
            <Bot className="h-6 w-6 text-green-500" />
            <p className="text-xs text-muted-foreground">AI 实战次数</p>
            <p className="text-xl font-bold">5</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex flex-col items-center gap-2 p-5">
            <Clock className="h-6 w-6 text-orange-500" />
            <p className="text-xs text-muted-foreground">总学习时长</p>
            <p className="text-xl font-bold">8.5 小时</p>
          </CardContent>
        </Card>
      </div>


      {/* Course Progress Detail */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5" />
            课程学习详情
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {courseProgress.map((course) => (
            <div
              key={course.name}
              className="flex flex-col gap-2 rounded-lg border p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-3">
                {course.status === "completed" ? (
                  <CheckCircle className="h-5 w-5 shrink-0 text-green-500" />
                ) : (
                  <Circle className="h-5 w-5 shrink-0 text-blue-500" />
                )}
                <span className="font-medium">{course.name}</span>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span>
                  {course.status === "completed" ? "✅ 已完成" : "🔵 学习中"}
                </span>
                {course.status === "in-progress" && course.progress != null && (
                  <div className="flex items-center gap-2">
                    <span>进度:</span>
                    <Progress value={course.progress} className="h-2 w-20" />
                    <span>{course.progress}%</span>
                  </div>
                )}
                {course.status === "completed" && (
                  <span>测验得分: {course.score}</span>
                )}
                <span>
                  {course.date !== "-"
                    ? `完成时间: ${course.date}`
                    : "-"}
                </span>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* CAPA Reports */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileCheck className="h-5 w-5" />
            CAPA 报告记录
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  <th className="pb-3 pr-4 font-medium">项目名称</th>
                  <th className="pb-3 pr-4 font-medium">创建时间</th>
                  <th className="pb-3 pr-4 font-medium">分析深度</th>
                  <th className="pb-3 pr-4 font-medium">质量评分</th>
                  <th className="pb-3 font-medium">状态</th>
                </tr>
              </thead>
              <tbody>
                {capaReports.map((report) => (
                  <tr key={report.name} className="border-b last:border-0">
                    <td className="py-3 pr-4 font-medium">{report.name}</td>
                    <td className="py-3 pr-4 text-muted-foreground">{report.date}</td>
                    <td className="py-3 pr-4">{report.depth}</td>
                    <td className="py-3 pr-4">{report.quality}</td>
                    <td className="py-3">{report.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Learning Activity Timeline */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            学习轨迹
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative ml-3 border-l-2 border-muted pl-6">
            {timeline.map((item, i) => (
              <div key={i} className="relative pb-6 last:pb-0">
                <div className="absolute -left-[31px] top-1 h-3 w-3 rounded-full border-2 border-primary bg-background" />
                <p className="text-xs text-muted-foreground">{item.time}</p>
                <p className="mt-0.5 text-sm">{item.text}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
