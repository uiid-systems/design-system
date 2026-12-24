"use client";

import { useContext } from "react";

import { SidebarContext, type SidebarContextValue } from "./SidebarContext";

export const useSidebar = (): SidebarContextValue => {
  const context = useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar must be used inside a <SidebarProvider>.");
  }
  return context;
};
