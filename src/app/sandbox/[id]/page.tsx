"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import {
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
} from "@/components/ui/resizable";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Bot, Send, MessageSquare, Printer } from "lucide-react";
import { cn } from "@/lib/utils";

interface Message {
  id: number;
  role: "system" | "user" | "assistant";
  content: string;
  timestamp: Date;
}

interface FormData {
  incident: string;
  immediateAction: string;
  rootCause: string;
  correctiveAction: string;
  preventiveAction: string;
}

const SHALLOW_KEYWORDS = ["粗心", "疏忽", "忘记", "不认真", "态度问题"];

const FIELD_LABELS: Record<keyof FormData, string> = {
  incident: "事件描述",
  immediateAction: "即时措施",
  rootCause: "根本原因",
  correctiveAction: "纠正措施",
  preventiveAction: "预防措施",
};



export default function SandboxPage() {
  const [messages, setMessages] = useState<Message[]>(() => [
    {
      id: 0,
      role: "assistant",
      content:
        "欢迎使用 CAPA 智能助手。我是你的 AI 导师，将引导你使用 5-Whys 方法分析问题的根本原因。\n\n请先描述你遇到的质量事故。",
      timestamp: new Date(),
    },
  ]);
  const [formData, setFormData] = useState<FormData>({
    incident: "",
    immediateAction: "",
    rootCause: "",
    correctiveAction: "",
    preventiveAction: "",
  });
  const [inputValue, setInputValue] = useState("");
  const [currentDepth, setCurrentDepth] = useState(0);
  const [conversationStep, setConversationStep] = useState(0);
  const [highlightedField, setHighlightedField] = useState<string | null>(null);
  const [msgCounter, setMsgCounter] = useState(1);

  const scrollRef = useRef<HTMLDivElement>(null);
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Store Why 2 answer for root cause summary
  const why2AnswerRef = useRef("");
  // Ref to read conversationStep inside stable resetIdleTimer callback
  const conversationStepRef = useRef(conversationStep);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  // Keep ref in sync with latest conversationStep so resetIdleTimer never needs it as a dep
  useEffect(() => {
    conversationStepRef.current = conversationStep;
  }, [conversationStep]);

  // Idle timer — stable reference (empty deps) avoids cascading useEffect re-runs
  const resetIdleTimer = useCallback(() => {
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    if (conversationStepRef.current < 7) {
      idleTimerRef.current = setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now(),
            role: "assistant",
            content:
              "💡 需要帮助吗？你可以描述你遇到的困难，或者参考以下思路：...",
            timestamp: new Date(),
          },
        ]);
      }, 30000);
    }
  }, []);

  useEffect(() => {
    resetIdleTimer();
    return () => {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    };
  }, [messages, resetIdleTimer]);

  const highlightField = (field: keyof FormData) => {
    setHighlightedField(field);
    setTimeout(() => setHighlightedField(null), 2000);
  };

  const addMessages = (
    userMsg: string,
    assistantContent: string,
    autoFill?: { field: keyof FormData; value: string }
  ) => {
    const userMessage: Message = {
      id: msgCounter,
      role: "user",
      content: userMsg,
      timestamp: new Date(),
    };
    const assistantMessage: Message = {
      id: msgCounter + 1,
      role: "assistant",
      content: assistantContent,
      timestamp: new Date(),
    };
    setMsgCounter((c) => c + 2);
    setMessages((prev) => [...prev, userMessage, assistantMessage]);

    if (autoFill) {
      setFormData((prev) => ({ ...prev, [autoFill.field]: autoFill.value }));
      highlightField(autoFill.field);
    }
  };

  const handleSend = () => {
    const text = inputValue.trim();
    if (!text) return;
    setInputValue("");

    switch (conversationStep) {
      case 0: {
        // User describes incident
        addMessages(
          text,
          "收到。我已将事件描述同步到左侧表单。\n\n现在让我们开始分析。\n\nWhy 1: 这个问题的直接原因是什么？",
          { field: "incident", value: text }
        );
        setCurrentDepth(1);
        setConversationStep(1);
        break;
      }
      case 1: {
        // Why 1 answer
        const shallowKeyword = SHALLOW_KEYWORDS.find((kw) =>
          text.includes(kw)
        );
        if (shallowKeyword) {
          // Challenge shallow answer but stay at step 1
          const userMessage: Message = {
            id: msgCounter,
            role: "user",
            content: text,
            timestamp: new Date(),
          };
          const assistantMessage: Message = {
            id: msgCounter + 1,
            role: "assistant",
            content: `⚠️ '${shallowKeyword}' 属于表面原因。我们需要继续深入。为什么会出现这种情况？是否有流程或系统层面的原因？`,
            timestamp: new Date(),
          };
          setMsgCounter((c) => c + 2);
          setMessages((prev) => [...prev, userMessage, assistantMessage]);
        } else {
          addMessages(
            text,
            "好的，让我们继续深入。\n\nWhy 2: 为什么会出现这个情况？背后有什么流程或系统层面的因素？"
          );
          setCurrentDepth(2);
          setConversationStep(2);
        }
        break;
      }
      case 2: {
        // Why 2 answer
        why2AnswerRef.current = text;
        addMessages(
          text,
          "我们正在接近根因了。\n\nWhy 3: 这个流程/系统问题是如何产生的？是否缺少某些机制或规范？"
        );
        setCurrentDepth(3);
        setConversationStep(3);
        break;
      }
      case 3: {
        // Why 3 answer — auto-fill root cause
        const rootCause = `${why2AnswerRef.current}；${text}`;
        addMessages(
          text,
          `很好！我已将根本原因同步到左侧表单：\n\n「${rootCause}」\n\n现在请思考：针对这个根因，应该采取什么纠正措施？（纠正措施 = 解决当前问题）`,
          { field: "rootCause", value: rootCause }
        );
        setCurrentDepth(4);
        setConversationStep(4);
        break;
      }
      case 4: {
        // Corrective action
        addMessages(
          text,
          "纠正措施已记录。\n\n最后一步：为了防止类似问题再次发生，你认为应该采取什么预防措施？（预防措施 = 防止未来复发）",
          { field: "correctiveAction", value: text }
        );
        setCurrentDepth(5);
        setConversationStep(5);
        break;
      }
      case 5: {
        // Preventive action
        addMessages(
          text,
          "🎉 分析完成！你的 CAPA 报告已基本完成。\n\n总结：\n- 事件描述 ✅\n- 根本原因 ✅（深度分析到第 5 层）\n- 纠正措施 ✅\n- 预防措施 ✅\n\n你可以在左侧表单中进一步编辑，完成后点击「导出报告」。",
          { field: "preventiveAction", value: text }
        );
        setConversationStep(7);
        break;
      }
      default: {
        // After completion, just echo
        const userMessage: Message = {
          id: msgCounter,
          role: "user",
          content: text,
          timestamp: new Date(),
        };
        const assistantMessage: Message = {
          id: msgCounter + 1,
          role: "assistant",
          content:
            "分析已完成。你可以在左侧表单中编辑内容，或点击「导出报告」导出。",
          timestamp: new Date(),
        };
        setMsgCounter((c) => c + 2);
        setMessages((prev) => [...prev, userMessage, assistantMessage]);
        break;
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const canExport = formData.rootCause.trim().length > 0;

  return (
    <div className="h-screen flex flex-col">
      <ResizablePanelGroup orientation="horizontal" className="flex-1">
        {/* Left Panel - CAPA 表单 */}
        <ResizablePanel defaultSize={45} minSize={30}>
          <div className="h-full flex flex-col p-4 overflow-auto">
            <Card className="flex-1 flex flex-col">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <MessageSquare className="h-5 w-5" />
                  CAPA 报告表单
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col gap-4">
                {(Object.keys(FIELD_LABELS) as (keyof FormData)[]).map(
                  (field) => (
                    <div key={field} className="space-y-1.5">
                      <label className="text-sm font-medium">
                        {FIELD_LABELS[field]}
                      </label>
                      <Textarea
                        value={formData[field]}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            [field]: e.target.value,
                          }))
                        }
                        placeholder={`请输入${FIELD_LABELS[field]}...`}
                        rows={3}
                        className={cn(
                          "transition-all duration-300",
                          highlightedField === field &&
                            "ring-2 ring-green-500"
                        )}
                      />
                    </div>
                  )
                )}
                <div className="pt-2 mt-auto">
                  <Button
                    className="w-full"
                    disabled={!canExport}
                    onClick={() => window.print()}
                  >
                    <Printer className="h-4 w-4 mr-2" />
                    导出报告
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </ResizablePanel>

        <ResizableHandle withHandle />

        {/* Right Panel - AI 对话 */}
        <ResizablePanel defaultSize={55} minSize={30}>
          <div className="h-full flex flex-col p-4">
            <Card className="flex-1 flex flex-col overflow-hidden">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-lg">
                    <Bot className="h-5 w-5" />
                    AI 导师
                  </span>
                  <Badge variant="secondary">
                    当前分析深度: 第 {currentDepth} 层
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col overflow-hidden p-0">
                {/* Chat messages */}
                <ScrollArea className="flex-1 px-4">
                  <div ref={scrollRef} className="space-y-4 py-4">
                    {messages.map((msg) => (
                      <div
                        key={msg.id}
                        className={cn(
                          "flex",
                          msg.role === "user"
                            ? "justify-end"
                            : "justify-start"
                        )}
                      >
                        <div
                          className={cn(
                            "max-w-[85%] rounded-lg px-3 py-2 text-sm whitespace-pre-wrap",
                            msg.role === "user"
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted"
                          )}
                        >
                          {msg.content}
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>

                {/* Input area */}
                <div className="flex items-center gap-2 p-4 border-t">
                  <Input
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="输入消息..."
                    className="flex-1"
                  />
                  <Button
                    size="icon"
                    onClick={handleSend}
                    disabled={!inputValue.trim()}
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
}
