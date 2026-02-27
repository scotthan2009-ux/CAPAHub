"use client";

import Link from "next/link";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/lib/auth-context";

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

const adminCount = mockUsers.filter((u) => u.role === "admin").length;
const userCount = mockUsers.filter((u) => u.role === "user").length;

export default function UsersPage() {
  const { isAdmin } = useAuth();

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

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">👥 用户管理</h1>
        <p className="mt-2 text-muted-foreground">
          查看和管理平台用户的学习进度
        </p>
      </div>

      {/* Summary Bar */}
      <div className="flex items-center gap-3">
        <Badge variant="outline" className="px-3 py-1 text-sm">
          总用户: {mockUsers.length} 人
        </Badge>
        <Badge variant="outline" className="px-3 py-1 text-sm">
          管理员: {adminCount} 人
        </Badge>
        <Badge variant="outline" className="px-3 py-1 text-sm">
          普通用户: {userCount} 人
        </Badge>
      </div>

      {/* User Table */}
      <Card>
        <CardHeader>
          <CardTitle>全部用户</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  <th className="pb-3 pr-4 font-medium">用户</th>
                  <th className="pb-3 pr-4 font-medium">邮箱</th>
                  <th className="pb-3 pr-4 font-medium">角色</th>
                  <th className="pb-3 pr-4 font-medium">学习进度</th>
                  <th className="pb-3 pr-4 font-medium">报告数量</th>
                  <th className="pb-3 pr-4 font-medium">最后活跃</th>
                  <th className="pb-3 font-medium">操作</th>
                </tr>
              </thead>
              <tbody>
                {mockUsers.map((user) => (
                  <tr key={user.id} className="border-b last:border-0">
                    <td className="py-3 pr-4 font-medium">{user.name}</td>
                    <td className="py-3 pr-4 text-muted-foreground">
                      {user.email}
                    </td>
                    <td className="py-3 pr-4">
                      <Badge
                        variant={user.role === "admin" ? "default" : "secondary"}
                      >
                        {user.role === "admin" ? "管理员" : "普通用户"}
                      </Badge>
                    </td>
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-2">
                        <Progress value={user.progress} className="h-2 w-24" />
                        <span className="text-xs text-muted-foreground">
                          {user.progress}%
                        </span>
                      </div>
                    </td>
                    <td className="py-3 pr-4">{user.reports}</td>
                    <td className="py-3 pr-4 text-muted-foreground">
                      {user.lastActive}
                    </td>
                    <td className="py-3">
                      <Link
                        href={`/admin/users/${user.id}`}
                        className="text-sm font-medium text-primary hover:underline"
                      >
                        查看详情
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
