import React from "react";
import { AmbientBackdrop } from "./AmbientBackdrop";
import { DesktopTopNav, MobileBottomNav } from "./Navigation";

export const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="relative flex min-h-dvh flex-col">
      <AmbientBackdrop />
      <DesktopTopNav />
      <main className="mx-auto w-full max-w-6xl flex-1 px-3.5 pt-5 pb-28 sm:px-6 sm:pt-7 lg:pb-12">
        {children}
      </main>
      <MobileBottomNav />
    </div>
  );
};
