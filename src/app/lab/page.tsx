"use client";

import { useState } from "react";
import Link from "next/link";
import { FlaskConical, ArrowRight } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type Category = "all" | "translation" | "dtp" | "engineering";

interface CaseItem {
  id: string;
  title: string;
  category: Category;
  categoryLabel: string;
  difficulty: number;
  description: string;
  tags: string[];
}

const cases: CaseItem[] = [
  {
    id: "1",
    title: "术语不一致导致客户投诉",
    category: "translation",
    categoryLabel: "翻译",
    difficulty: 3,
    description:
      "客户反馈交付文档中同一术语存在多种译法，导致终端用户理解混乱，引发正式投诉。",
    tags: ["术语管理", "一致性"],
  },
  {
    id: "2",
    title: "DTP 排版截断与格式错乱",
    category: "dtp",
    categoryLabel: "DTP",
    difficulty: 2,
    description:
      "桌面排版过程中文本框未适配目标语言长度，导致内容截断和格式错乱。",
    tags: ["DTP", "排版"],
  },
  {
    id: "3",
    title: "翻译流程缺陷导致漏译",
    category: "translation",
    categoryLabel: "翻译",
    difficulty: 4,
    description:
      "由于翻译流程中缺少完整性检查环节，部分段落在交付时被遗漏，客户发现后要求返工。",
    tags: ["流程缺陷", "漏译"],
  },
  {
    id: "4",
    title: "CAT 工具配置错误引发标签丢失",
    category: "engineering",
    categoryLabel: "工程",
    difficulty: 3,
    description:
      "CAT 工具过滤器配置不当，导致源文件中的格式标签在翻译过程中丢失，影响最终输出质量。",
    tags: ["CAT 工具", "工程配置"],
  },
];

const categoryTabs: { value: Category; label: string }[] = [
  { value: "all", label: "全部" },
  { value: "translation", label: "翻译" },
  { value: "dtp", label: "DTP" },
  { value: "engineering", label: "工程" },
];

const categoryColorMap: Record<string, string> = {
  翻译: "bg-blue-100 text-blue-700",
  DTP: "bg-purple-100 text-purple-700",
  工程: "bg-orange-100 text-orange-700",
};

function DifficultyStars({ count }: { count: number }) {
  return <span className="text-sm">{"⭐".repeat(count)}</span>;
}

export default function LabPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  const filtered =
    activeCategory === "all"
      ? cases
      : cases.filter((c) => c.category === activeCategory);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="flex items-center gap-2 text-3xl font-bold">
          <FlaskConical className="h-8 w-8" />
          案例对比实验室
        </h1>
        <p className="mt-2 text-muted-foreground">
          通过对比优秀与不合格的 CAPA 报告，学习如何撰写高质量的根因分析
        </p>
      </div>

      {/* Filter */}
      <Tabs
        value={activeCategory}
        onValueChange={(v: string) => setActiveCategory(v as Category)}
      >
        <TabsList>
          {categoryTabs.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value}>
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {filtered.map((c) => (
          <Card key={c.id} className="flex flex-col justify-between">
            <CardHeader>
              <div className="flex items-center justify-between">
                <Badge
                  variant="secondary"
                  className={cn(
                    "text-xs",
                    categoryColorMap[c.categoryLabel]
                  )}
                >
                  {c.categoryLabel}
                </Badge>
                <DifficultyStars count={c.difficulty} />
              </div>
              <CardTitle className="mt-2 text-lg">{c.title}</CardTitle>
              <CardDescription>{c.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {c.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
            <CardFooter>
              <Link
                href={`/lab/${c.id}`}
                className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
              >
                查看对比
                <ArrowRight className="h-4 w-4" />
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
