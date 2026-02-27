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
import { Button } from "@/components/ui/button";
import { BookOpen, Clock, CheckCircle, Lock, PlayCircle } from "lucide-react";

const courses = [
  {
    id: 1,
    slug: "capa-basics",
    title: "CAPA 基础入门",
    description:
      "了解 CAPA（纠正与预防措施）的核心概念、流程框架及其在本地化行业中的应用价值。",
    duration: 15,
    status: "completed" as const,
  },
  {
    id: 2,
    slug: "five-whys",
    title: "5-Whys 分析方法论",
    description:
      "掌握 5-Whys 根因分析法，学习如何通过逐层追问找到问题的真正根因，而非停留在表面现象。",
    duration: 20,
    status: "in-progress" as const,
    progress: 60,
  },
  {
    id: 3,
    slug: "root-cause-tree",
    title: "根因分类树与纠正措施设计",
    description:
      "学习使用根因分类树对问题进行系统归类，并针对不同类型的根因设计有效的纠正与预防措施。",
    duration: 25,
    status: "locked" as const,
  },
];

const statusConfig = {
  completed: {
    label: "✅ 已完成",
    badgeClass: "bg-green-100 text-green-700 border-green-200",
    buttonText: "开始学习",
    buttonVariant: "outline" as const,
    icon: CheckCircle,
  },
  "in-progress": {
    label: "🔵 学习中",
    badgeClass: "bg-blue-100 text-blue-700 border-blue-200",
    buttonText: "继续学习",
    buttonVariant: "default" as const,
    icon: PlayCircle,
  },
  locked: {
    label: "🔒 未解锁",
    badgeClass: "bg-gray-100 text-gray-500 border-gray-200",
    buttonText: "🔒 需完成前置课程",
    buttonVariant: "secondary" as const,
    icon: Lock,
  },
};

export default function AcademyPage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <div className="mx-auto max-w-3xl px-6 py-16">
        {/* Page Header */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            📚 理论学院
          </h1>
          <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">
            系统学习 CAPA 方法论，掌握根因分析核心技能
          </p>
        </div>

        {/* Course List */}
        <div className="flex flex-col gap-6">
          {courses.map((course) => {
            const config = statusConfig[course.status];
            const isLocked = course.status === "locked";

            return (
              <Card
                key={course.id}
                className={isLocked ? "opacity-60" : undefined}
              >
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                        {course.id}
                      </span>
                      <div className="space-y-1">
                        <CardTitle className="text-lg">
                          {course.title}
                        </CardTitle>
                        <CardDescription>{course.description}</CardDescription>
                      </div>
                    </div>
                    <Badge className={config.badgeClass}>
                      {config.label}
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>{course.duration} 分钟</span>
                      </div>

                      {course.status === "in-progress" && (
                        <div className="flex items-center gap-3">
                          <Progress
                            value={course.progress}
                            className="h-2 w-40"
                          />
                          <span className="text-xs text-muted-foreground">
                            {course.progress}%
                          </span>
                        </div>
                      )}
                    </div>

                    {isLocked ? (
                      <Button
                        variant={config.buttonVariant}
                        disabled
                        className="shrink-0"
                      >
                        {config.buttonText}
                      </Button>
                    ) : (
                      <Link href={`/academy/${course.slug}`}>
                        <Button
                          variant={config.buttonVariant}
                          className="shrink-0"
                        >
                          <config.icon className="mr-1.5 h-4 w-4" />
                          {config.buttonText}
                        </Button>
                      </Link>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
