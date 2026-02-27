"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, FileText, BookOpen, FileCheck } from "lucide-react";

type ResourceType = "template" | "glossary" | "standard";

interface Resource {
  id: string;
  title: string;
  type: ResourceType;
  description: string;
  version: string;
  downloads: number;
}

const resources: Resource[] = [
  {
    id: "1",
    title: "CAPA 报告标准模板",
    type: "template",
    description: "包含完整 CAPA 流程的标准报告模板，适用于各类质量事件记录。",
    version: "v2.1",
    downloads: 328,
  },
  {
    id: "2",
    title: "本地化行业 CAPA 术语表",
    type: "glossary",
    description: "涵盖本地化行业常用的 CAPA 相关术语及其中英文对照。",
    version: "v1.3",
    downloads: 215,
  },
  {
    id: "3",
    title: "ISO 9001 质量管理快速指南",
    type: "standard",
    description: "ISO 9001 质量管理体系核心要求的快速参考指南。",
    version: "v1.0",
    downloads: 189,
  },
  {
    id: "4",
    title: "本地化 QA 检查清单",
    type: "template",
    description: "本地化项目质量检查的标准清单，覆盖语言、功能和排版检查。",
    version: "v3.0",
    downloads: 412,
  },
];

const typeConfig: Record<ResourceType, { label: string; icon: React.ReactNode }> = {
  template: { label: "模板", icon: <FileText className="h-4 w-4" /> },
  glossary: { label: "术语库", icon: <BookOpen className="h-4 w-4" /> },
  standard: { label: "标准文档", icon: <FileCheck className="h-4 w-4" /> },
};

export default function ResourcesPage() {
  const [activeTab, setActiveTab] = useState("all");

  const filtered =
    activeTab === "all"
      ? resources
      : resources.filter((r) => r.type === activeTab);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">📦 资源库</h1>
        <p className="text-muted-foreground mt-2">
          下载模板、查阅术语库和质量标准文档
        </p>
      </div>

      {/* Filter tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="all">全部</TabsTrigger>
          <TabsTrigger value="template">模板</TabsTrigger>
          <TabsTrigger value="glossary">术语库</TabsTrigger>
          <TabsTrigger value="standard">标准文档</TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Resource cards */}
      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((resource) => (
          <Card key={resource.id}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">{resource.title}</CardTitle>
                <Badge variant="outline" className="flex items-center gap-1">
                  {typeConfig[resource.type].icon}
                  {typeConfig[resource.type].label}
                </Badge>
              </div>
              <CardDescription>{resource.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span>版本: {resource.version}</span>
                <span>下载: {resource.downloads}</span>
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4" />
                下载
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
