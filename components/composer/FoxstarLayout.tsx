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
    className={`flex items-center gap-2 px-4 py-2 rounded text-sm font-light transition-all ${
      active
        ? "bg-[#f5f0e8] text-white shadow-sm"
        : "text-prague-bone/60 hover:text-white hover:bg-[#355663]"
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
    primary: "bg-prague-gold hover:bg-prague-gold/80 text-white",
    danger: "bg-prague-gold hover:bg-prague-gold/80 text-white",
    success: "bg-prague-slate hover:bg-prague-slate/80 text-white",
    ghost: "bg-transparent hover:bg-[#355663] text-prague-bone/70",
  };
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2 rounded text-sm font-light transition-all ${styles[variant]}`}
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
    <div className="flex flex-col h-screen bg-[#0f1f2a] text-prague-bone font-montserrat">
      <header className="h-16 bg-[#0f1f2a] border-b border-[#355663] flex items-center justify-between px-6 shrink-0">
        <div className="flex items-center gap-8">
          <div className="text-xl font-light tracking-tight flex items-center gap-2">
            <Settings className="w-6 h-6 text-white" />
            <span className="uppercase text-sm tracking-wider font-light">
              The Composer
            </span>
          </div>
          <div className="flex items-center bg-[#0f1f2a] rounded-md p-1 border border-[#355663]">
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
        <div className="text-sm font-light text-prague-bone/40 uppercase tracking-widest">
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
