"use client";

import React from "react";
import {
  Settings,
  FileText,
  Save,
  Download,
  Layers,
  Type,
} from "lucide-react";

type ViewMode = "blocks" | "content" | "details";

interface FoxstarLayoutProps {
  children: React.ReactNode;
  onExport: () => void;
  onSave?: () => void;
  mode: ViewMode;
  setMode: (mode: ViewMode) => void;
}

const ModeButton = ({
  active,
  onClick,
  icon: Icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ElementType;
  label: string;
}) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-2 px-4 py-2 rounded text-sm font-medium transition-all ${
      active
        ? "bg-[#3c3d42] text-white shadow-sm"
        : "text-gray-400 hover:text-white hover:bg-[#2c2d32]"
    }`}
  >
    <Icon className="w-4 h-4" />
    {label}
  </button>
);

const ActionButton = ({
  children,
  onClick,
  variant = "primary",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "danger" | "success" | "ghost";
}) => {
  const styles = {
    primary: "bg-blue-600 hover:bg-blue-500 text-white",
    danger: "bg-red-600 hover:bg-red-500 text-white",
    success: "bg-green-600 hover:bg-green-500 text-white",
    ghost: "bg-transparent hover:bg-[#2c2d32] text-gray-300",
  };
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2 rounded text-sm font-medium transition-all ${styles[variant]}`}
    >
      {children}
    </button>
  );
};

export const FoxstarLayout = ({
  children,
  onExport,
  onSave,
  mode,
  setMode,
}: FoxstarLayoutProps) => {
  return (
    <div className="flex flex-col h-screen bg-[#1a1b1e] text-gray-100 font-sans">
      <header className="h-16 bg-[#25262b] border-b border-[#2c2d32] flex items-center justify-between px-6 shrink-0">
        <div className="flex items-center gap-8">
          <div className="text-xl font-bold tracking-tight flex items-center gap-2">
            <Settings className="w-6 h-6 text-white" />
            <span className="uppercase text-sm tracking-wider font-semibold">
              The Composer
            </span>
          </div>
          <div className="flex items-center bg-[#1a1b1e] rounded-md p-1 border border-[#2c2d32]">
            <ModeButton
              active={mode === "blocks"}
              onClick={() => setMode("blocks")}
              icon={Layers}
              label="Blocks"
            />
            <ModeButton
              active={mode === "content"}
              onClick={() => setMode("content")}
              icon={Type}
              label="Content"
            />
            <ModeButton
              active={mode === "details"}
              onClick={() => setMode("details")}
              icon={FileText}
              label="Details"
            />
          </div>
        </div>
        <div className="text-sm font-medium text-gray-500 uppercase tracking-widest">
          composer / generation-request.v1
        </div>
        <div className="flex items-center gap-2">
          <ActionButton onClick={onSave} variant="ghost">
            <Save className="w-4 h-4" /> Save
          </ActionButton>
          <ActionButton onClick={onExport} variant="success">
            <Download className="w-4 h-4" /> Export JSON
          </ActionButton>
        </div>
      </header>
      <main className="flex-1 overflow-hidden flex">{children}</main>
    </div>
  );
};
