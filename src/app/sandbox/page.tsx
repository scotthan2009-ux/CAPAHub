import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const sessions = [
  {
    id: "1",
    title: "网站本地化术语错误 CAPA",
    status: "draft" as const,
    date: "2024-12-10",
  },
  {
    id: "2",
    title: "手册排版问题 CAPA",
    status: "completed" as const,
    date: "2024-12-08",
  },
];

export default function SandboxPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">🤖 AI 实战沙盒</h1>
        <p className="text-muted-foreground mt-2">
          在 AI 导师的引导下，完成真实场景的 CAPA 报告
        </p>
      </div>

      {/* New project button */}
      <Button asChild size="lg">
        <Link href="/sandbox/new">新建项目</Link>
      </Button>

      {/* History */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">历史记录</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {sessions.map((session) => (
            <Card key={session.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">{session.title}</CardTitle>
                  <Badge
                    variant={
                      session.status === "completed" ? "default" : "secondary"
                    }
                  >
                    {session.status === "completed" ? "已完成" : "草稿"}
                  </Badge>
                </div>
                <CardDescription>{session.date}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" size="sm" asChild>
                  <Link href={`/sandbox/${session.id}`}>
                    {session.status === "completed" ? "查看" : "继续"}
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
