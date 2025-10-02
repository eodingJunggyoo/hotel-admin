"use client";

import { trpc } from "@/utils/trpc/client";
import { createContext, useContext } from "react";
import { useAuth } from "@clerk/nextjs";
import type { User } from "@myapp/prisma";

const UserContext = createContext<
  | {
      user: User | null;
      isLoading: boolean;
    }
  | undefined
>(undefined);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const { isSignedIn, isLoaded } = useAuth();

  // 인증 상태가 로드되지 않았거나 로그인하지 않은 경우
  if (!isLoaded || !isSignedIn) {
    return <UserContext.Provider value={{ user: null, isLoading: !isLoaded }}>{children}</UserContext.Provider>;
  }

  // 로그인한 경우에만 사용자 정보 조회
  const { data: user, isLoading } = trpc.userRouter.getMe.useQuery(undefined, {
    retry: 0,
    enabled: isSignedIn && isLoaded,
  });

  return <UserContext.Provider value={{ user: user || null, isLoading }}>{children}</UserContext.Provider>;
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser must be used within UserProvider");
  }
  return context;
}
