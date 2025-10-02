"use client";

import { UserProvider } from "@/components/providers/user";

export function LayoutContent({ children }: { children: React.ReactNode }) {
  return <UserProvider>{children}</UserProvider>;
}
