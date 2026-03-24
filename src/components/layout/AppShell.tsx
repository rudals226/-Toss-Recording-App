import { type ReactNode } from "react";
import { BottomNav } from "./BottomNav";

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="flex justify-center min-h-screen bg-toss-bg">
      <div className="w-full max-w-[390px] relative min-h-screen bg-toss-bg">
        <main className="pb-20">{children}</main>
        <BottomNav />
      </div>
    </div>
  );
}
