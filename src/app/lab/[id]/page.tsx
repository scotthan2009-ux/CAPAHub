"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, MessageSquareWarning } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import {
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
} from "@/components/ui/resizable";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

// --------------- Types ---------------

type Version = "bad" | "good";

type SectionKey =
  | "incident"
  | "immediateAction"
  | "rootCause"
  | "correctiveAction"
  | "preventiveAction";

type Severity = "critical" | "major" | "minor";

interface CAPAReport {
  incident: string;
  immediateAction: string;
  rootCause: string;
  correctiveAction: string;
  preventiveAction: string;
}

interface Annotation {
  id: string;
  targetSection: SectionKey;
  severity: Severity;
  badComment: string;
  goodComment: string;
}

// --------------- Constants ---------------

const sectionLabels: Record<SectionKey, string> = {
  incident: "事件描述",
  immediateAction: "即时措施",
  rootCause: "根本原因",
  correctiveAction: "纠正措施",
  preventiveAction: "预防措施",
};

const severityConfig: Record<Severity, { label: string; className: string }> = {
  critical: { label: "严重", className: "bg-red-100 text-red-700 border-red-200" },
  major: { label: "重要", className: "bg-yellow-100 text-yellow-700 border-yellow-200" },
  minor: { label: "轻微", className: "bg-blue-100 text-blue-700 border-blue-200" },
};

// --------------- Mock Data ---------------

const caseData = {
  title: "术语不一致导致客户投诉",
  category: "翻译",
  difficulty: 3,
};

const badVersion: CAPAReport = {
  incident:
    `客户 A 反馈交付的用户手册中，同一英文术语 \u201Carrow key\u201D 出现了\u201C方向键\u201D和\u201C箭头键\u201D两种译法。客户表示不满意。`,
  immediateAction: `安排译员对文档进行全文检查，统一术语后重新交付。`,
  rootCause: `译员工作不够仔细，翻译时没有注意术语的一致性。`,
  correctiveAction: `对该译员进行口头提醒，要求以后注意术语一致性。`,
  preventiveAction: `提醒所有译员在翻译时注意术语一致性。`,
};

const goodVersion: CAPAReport = {
  incident:
    `客户 A 反馈交付的用户手册（项目编号 P-2024-XXX）中，同一英文术语 \u201Carrow key\u201D 在第 3 章出现\u201C方向键\u201D译法，在第 5 章出现\u201C箭头键\u201D译法，共涉及 12 处不一致。客户于 2024-01-15 提交正式投诉，要求返工并解释原因。`,
  immediateAction:
    `1. 当日安排高级译审对全文进行术语一致性审查，识别出 12 处不一致并修正。\n2. 与客户沟通修正方案，承诺 48 小时内交付修正版本。\n3. 对同期进行中的该客户其他项目进行术语抽查。`,
  rootCause:
    `通过 5-Whys 分析：\n1. 为什么术语不一致？→ 两位译员使用了不同的译法。\n2. 为什么译员使用不同译法？→ 项目未指定统一术语库（Term Base）。\n3. 为什么未指定术语库？→ PM 在项目启动时未执行术语库检查流程。\n4. 为什么未执行？→ 当前项目启动 Checklist 中缺少\u201C术语库确认\u201D环节。\n5. 为什么缺少？→ 该 Checklist 上次更新于 2022 年，未纳入术语管理相关条目。\n\n根本原因：项目启动流程（Checklist）缺失术语库确认环节，导致多译员协作时无统一术语参照标准。`,
  correctiveAction:
    `1. 更新项目启动 Checklist，增加\u201C术语库确认与分配\u201D必选项。\n2. 为客户 A 建立专属术语库，包含已确认的 156 条核心术语。\n3. 在 CAT 工具中配置术语库自动检查，不一致时弹出警告。`,
  preventiveAction:
    `1. 将\u201C术语库确认\u201D纳入所有新项目的强制启动流程，PM 未确认则无法进入翻译阶段。\n2. 每季度审查和更新项目启动 Checklist，确保覆盖最新质量要求。\n3. 开展一次全员培训，主题为\u201C术语管理最佳实践\u201D，培训后进行考核。`,
};

const annotations: Annotation[] = [
  {
    id: "ann-1",
    targetSection: "rootCause",
    severity: "critical",
    badComment:
      `❌ 仅列出\u201C译员工作不够仔细\u201D，属于人为因素的表面原因。未探究为何译员会出现不一致（是否缺少术语库？流程是否有漏洞？），无法从根本上防止问题再次发生。`,
    goodComment:
      `✅ 运用 5-Whys 方法逐层深入，从\u201C译员使用不同译法\u201D追溯到\u201C项目启动 Checklist 缺失术语库确认环节\u201D，触及流程与系统层面的根因，具备真正的预防价值。`,
  },
  {
    id: "ann-2",
    targetSection: "correctiveAction",
    severity: "major",
    badComment:
      `❌ \u201C口头提醒\u201D不具备可追溯性和可执行性，无法验证是否落实，也无法防止其他译员犯同样的错误。纠正措施应针对系统和流程，而非仅针对个人。`,
    goodComment:
      `✅ 措施涵盖流程更新（Checklist）、资产建设（术语库）和工具配置（CAT 自动检查）三个维度，形成多层防护，确保问题不再复发。`,
  },
  {
    id: "ann-3",
    targetSection: "preventiveAction",
    severity: "major",
    badComment:
      `❌ \u201C提醒所有译员注意\u201D过于笼统，缺乏具体的执行标准和验证机制。预防措施应当是可量化、可检查、可持续的系统性改进。`,
    goodComment:
      `✅ 预防措施包含强制流程门控（PM 未确认术语库则无法启动翻译）、定期审查机制（季度 Checklist 更新）和能力建设（全员培训+考核），形成完整的预防体系。`,
  },
];

// --------------- Component ---------------

export default function CaseDetailPage() {
  const [version, setVersion] = useState<Version>("bad");

  const report = version === "bad" ? badVersion : goodVersion;

  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col gap-4">
      {/* Back */}
      <Link
        href="/lab"
        className="inline-flex w-fit items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        返回案例列表
      </Link>

      {/* Header */}
      <div className="flex items-center gap-3">
        <h1 className="text-2xl font-bold">{caseData.title}</h1>
        <Badge variant="secondary" className="bg-blue-100 text-blue-700">
          {caseData.category}
        </Badge>
        <span className="text-sm">{"⭐".repeat(caseData.difficulty)}</span>
      </div>

      {/* Split View */}
      <ResizablePanelGroup orientation="horizontal" className="flex-1 rounded-lg border">
        {/* Left Panel - CAPA Report */}
        <ResizablePanel defaultSize={60} minSize={35}>
          <div className="flex h-full flex-col">
            {/* Version Toggle */}
            <div className="flex gap-2 border-b p-4">
              <Button
                variant={version === "bad" ? "destructive" : "outline"}
                size="sm"
                onClick={() => setVersion("bad")}
              >
                ❌ 不合格版本
              </Button>
              <Button
                variant={version === "good" ? "default" : "outline"}
                size="sm"
                onClick={() => setVersion("good")}
              >
                ✅ 优秀版本
              </Button>
            </div>

            {/* Report Content */}
            <ScrollArea className="flex-1">
              <div className="space-y-6 p-6">
                {(Object.keys(sectionLabels) as SectionKey[]).map((key) => (
                  <section key={key}>
                    <h3 className="mb-2 flex items-center gap-2 text-base font-semibold">
                      <span
                        className={cn(
                          "inline-block h-2 w-2 rounded-full",
                          version === "bad" ? "bg-red-500" : "bg-green-500"
                        )}
                      />
                      {sectionLabels[key]}
                    </h3>
                    <p className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                      {report[key]}
                    </p>
                  </section>
                ))}
              </div>
            </ScrollArea>
          </div>
        </ResizablePanel>

        <ResizableHandle withHandle />

        {/* Right Panel - AI Annotations */}
        <ResizablePanel defaultSize={40} minSize={25}>
          <div className="flex h-full flex-col">
            <div className="flex items-center gap-2 border-b p-4">
              <MessageSquareWarning className="h-5 w-5 text-primary" />
              <h2 className="text-base font-semibold">AI 批注</h2>
            </div>

            <ScrollArea className="flex-1">
              <div className="space-y-4 p-4">
                {annotations.map((ann) => {
                  const severity = severityConfig[ann.severity];
                  return (
                    <Card key={ann.id}>
                      <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-sm">
                            {sectionLabels[ann.targetSection]}
                          </CardTitle>
                          <Badge
                            variant="outline"
                            className={cn("text-xs", severity.className)}
                          >
                            {severity.label}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                          {version === "bad" ? ann.badComment : ann.goodComment}
                        </p>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </ScrollArea>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
}
