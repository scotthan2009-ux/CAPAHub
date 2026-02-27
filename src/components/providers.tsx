"use client";

import { LearningProvider } from "@/lib/learning-context";
import { AuthProvider } from "@/lib/auth-context";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <LearningProvider>{children}</LearningProvider>
    </AuthProvider>
  );
}
