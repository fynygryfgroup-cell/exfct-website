"use client";

import React, { useState } from "react";
import { useForm, FormProvider, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FoxstarLayout } from "@/components/composer/FoxstarLayout";
import { BlockRenderer } from "@/components/composer/BlockRenderer";
import { GenerationRequestSchema, ComposerFormSchema } from "@/schemas/generation-request";
import { createDefaultRequest } from "@/templates/defaults";
import { Plus, Trash2 } from "lucide-react";

type ViewMode = "blocks" | "content" | "details";

export default function ComposerPage() {
  const [mode, setMode] = useState<ViewMode>("blocks");
  const [defaultValues] = useState(() => createDefaultRequest());

  const methods = useForm({
    defaultValues,
    resolver: zodResolver(ComposerFormSchema),
    mode: "onChange",
  });

  const { control, handleSubmit, register, watch } = methods;

  const { fields: sectionFields, append: appendSection, remove: removeSection } = useFieldArray({
    control,
    name: "user_inputs.content_model.sections" as never,
  });

  const onExport = handleSubmit((data) => {
    const fullPayload = {
      ...defaultValues,
      ...data,
      request_meta: {
        ...defaultValues.request_meta,
        request_id: crypto.randomUUID?.() || `req-${Date.now()}`,
        idempotency_key: crypto.randomUUID?.() || `idem-${Date.now()}`,
        submitted_at: new Date().toISOString(),
      },
    };
    const result = GenerationRequestSchema.safeParse(fullPayload);
    if (!result.success) {
      console.error("Validation errors:", result.error.format());
      alert("Export failed. Check console for validation errors.");
      return;
    }
    const blob = new Blob([JSON.stringify(result.data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${data.organization.project_code || "project"}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  const renderSidebar = () => {
    if (mode === "details") {
      return (
        <div className="w-80 bg-[#0f1f2a] border-r border-[#355663] p-6 overflow-y-auto">
          <h2 className="text-sm font-light uppercase text-prague-bone/60 tracking-wider mb-6">
            Organization
          </h2>
          <div className="space-y-4">
            {[
              { label: "Org ID", name: "organization.org_id" },
              { label: "Business Unit", name: "organization.business_unit" },
              { label: "Department", name: "organization.department" },
              { label: "Cost Center", name: "organization.cost_center" },
              { label: "Project Code", name: "organization.project_code" },
            ].map((field) => (
              <div key={field.name} className="space-y-1">
                <label className="text-xs text-prague-bone/40">{field.label}</label>
                <input
                  {...register(field.name as never)}
                  className="w-full bg-[#0f1f2a] border border-[#f5f0e8] rounded p-2 text-sm text-white focus:ring-2 focus:ring-prague-gold outline-none"
                />
              </div>
            ))}
          </div>
          <h2 className="text-sm font-light uppercase text-prague-bone/60 tracking-wider mb-6 mt-8">
            Brand Context
          </h2>
          <div className="space-y-4">
            {[
              { label: "Brand System", name: "brand_context.brand_system" },
              { label: "Brand Version", name: "brand_context.brand_version" },
              { label: "Theme", name: "brand_context.theme" },
              { label: "Locale", name: "brand_context.locale" },
            ].map((field) => (
              <div key={field.name} className="space-y-1">
                <label className="text-xs text-prague-bone/40">{field.label}</label>
                <input
                  {...register(field.name as never)}
                  className="w-full bg-[#0f1f2a] border border-[#f5f0e8] rounded p-2 text-sm text-white focus:ring-2 focus:ring-prague-gold outline-none"
                />
              </div>
            ))}
          </div>
        </div>
      );
    }
    if (mode === "blocks") {
      return (
        <div className="w-80 bg-[#0f1f2a] border-r border-[#355663] p-6 overflow-y-auto">
          <h2 className="text-sm font-light uppercase text-prague-bone/60 tracking-wider mb-4">
            Sections
          </h2>
          <p className="text-xs text-prague-bone/40 mb-6">
            Add sections to your content model. Each section holds blocks.
          </p>
          <button
            type="button"
            onClick={() =>
              appendSection({
                section_id: `sec-${Date.now()}`,
                label: "New Section",
                blocks: [],
              } as never)
            }
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-prague-gold hover:bg-prague-gold/80 rounded text-sm font-light text-white transition-colors"
          >
            <Plus className="w-4 h-4" /> Add Section
          </button>
        </div>
      );
    }
    return (
      <div className="w-80 bg-[#0f1f2a] border-r border-[#355663] p-6 overflow-y-auto">
        <h2 className="text-sm font-light uppercase text-prague-bone/60 tracking-wider mb-4">
          Content
        </h2>
        <p className="text-xs text-prague-bone/40">
          Select a block in the canvas to edit its content.
        </p>
      </div>
    );
  };

  return (
    <FormProvider {...methods}>
      <FoxstarLayout mode={mode} setMode={setMode} onExport={onExport}>
        {renderSidebar()}
        <div className="flex-1 bg-[#0f1f2a] overflow-y-auto p-8">
          <div className="max-w-3xl mx-auto space-y-6">
            {sectionFields.map((section, sectionIndex) => (
              <div
                key={section.id}
                className="bg-[#0f1f2a] border border-[#355663] rounded-lg p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <input
                    {...register(
                      `user_inputs.content_model.sections.${sectionIndex}.label` as never
                    )}
                    className="bg-transparent text-lg font-light text-white border-b border-transparent hover:border-[#f5f0e8] focus:border-prague-gold outline-none transition-colors px-1 py-1"
                  />
                  <button
                    type="button"
                    onClick={() => removeSection(sectionIndex)}
                    className="text-prague-bone/40 hover:text-prague-gold transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <BlockRenderer sectionIndex={sectionIndex} />
              </div>
            ))}
            {sectionFields.length === 0 && (
              <div className="text-center text-prague-bone/40 py-12 border-2 border-dashed border-[#355663] rounded-lg">
                <p className="text-sm">
                  Use the sidebar to add sections, then click into a section to add blocks.
                </p>
              </div>
            )}
          </div>
        </div>
        <div className="w-96 bg-[#0f1f2a] border-l border-[#355663] overflow-y-auto p-4">
          <h3 className="text-xs font-light uppercase text-prague-bone/40 tracking-wider mb-3">
            Live JSON Preview
          </h3>
          <pre className="text-[10px] text-prague-bone/60 font-montserrat overflow-x-auto whitespace-pre-wrap break-all">
            {JSON.stringify(watch(), null, 2)}
          </pre>
        </div>
      </FoxstarLayout>
    </FormProvider>
  );
}
