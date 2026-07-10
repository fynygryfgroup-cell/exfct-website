"use client";

import React from "react";
import { useFormContext, useFieldArray } from "react-hook-form";
import { Plus, Trash2, GripVertical, Type, List, FileText } from "lucide-react";
import { GenerationRequest } from "@/schemas/generation-request";

const HeadingEditor = ({
  index,
  sectionIndex,
}: {
  index: number;
  sectionIndex: number;
}) => {
  const { register } = useFormContext<GenerationRequest>();
  return (
    <div className="space-y-2">
      <label className="text-xs font-light uppercase text-prague-bone/60">
        Heading Text
      </label>
      <input
        {...register(
          `user_inputs.content_model.sections.${sectionIndex}.blocks.${index}.content`
        )}
        className="w-full bg-[#355663] border border-[#f5f0e8] rounded p-3 text-lg font-light text-white focus:ring-2 focus:ring-prague-gold outline-none transition-all"
        placeholder="Enter a powerful headline..."
      />
    </div>
  );
};

const RichTextEditor = ({
  index,
  sectionIndex,
}: {
  index: number;
  sectionIndex: number;
}) => {
  const { register } = useFormContext<GenerationRequest>();
  return (
    <div className="space-y-2">
      <label className="text-xs font-light uppercase text-prague-bone/60">
        Body Content (Markdown)
      </label>
      <textarea
        {...register(
          `user_inputs.content_model.sections.${sectionIndex}.blocks.${index}.content`
        )}
        className="w-full h-32 bg-[#355663] border border-[#f5f0e8] rounded p-3 text-sm text-white focus:ring-2 focus:ring-prague-gold outline-none transition-all resize-y"
        placeholder="Write your content here. Use **bold** for emphasis."
      />
    </div>
  );
};

const ListBlockEditor = ({
  index,
  sectionIndex,
}: {
  index: number;
  sectionIndex: number;
}) => {
  const { control, register } = useFormContext<GenerationRequest>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: `user_inputs.content_model.sections.${sectionIndex}.blocks.${index}.items` as never,
  });
  return (
    <div className="space-y-3">
      <label className="text-xs font-light uppercase text-prague-bone/60">
        List Items
      </label>
      <div className="space-y-2 pl-2 border-l-2 border-[#f5f0e8]">
        {fields.map((item, itemIndex) => (
          <div key={item.id} className="flex items-center gap-2">
            <span className="text-prague-bone/40">&bull;</span>
            <input
              {...register(
                `user_inputs.content_model.sections.${sectionIndex}.blocks.${index}.items.${itemIndex}` as never
              )}
              className="flex-1 bg-transparent border-b border-[#f5f0e8] text-white p-1 focus:border-prague-gold outline-none transition-colors"
              placeholder="List item..."
            />
            <button
              type="button"
              onClick={() => remove(itemIndex)}
              className="text-prague-bone/40 hover:text-prague-gold transition-colors"
            >
              <Trash2 className="w-3 h-3" />
            </button>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={() => append("" as never)}
        className="flex items-center gap-1 text-xs text-prague-gold hover:text-prague-gold/80 transition-colors"
      >
        <Plus className="w-3 h-3" /> Add Item
      </button>
    </div>
  );
};

const BlockWrapper = ({
  children,
  blockType,
  onDelete,
}: {
  children: React.ReactNode;
  blockType: string;
  onDelete: () => void;
}) => {
  const iconMap: Record<string, React.ReactNode> = {
    heading: <Type className="w-4 h-4 text-prague-gold" />,
    rich_text: <FileText className="w-4 h-4 text-prague-slate" />,
    list: <List className="w-4 h-4 text-prague-gold" />,
  };
  return (
    <div className="group relative bg-[#0f1f2a] border border-[#355663] rounded-lg p-4 mb-3 hover:border-[#f5f0e8] transition-all">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <GripVertical className="w-4 h-4 text-prague-bone/30 cursor-grab" />
          {iconMap[blockType]}
          <span className="text-xs font-light uppercase text-prague-bone/60 tracking-wider">
            {blockType.replace("_", " ")}
          </span>
        </div>
        <button
          type="button"
          onClick={onDelete}
          className="opacity-0 group-hover:opacity-100 text-prague-bone/40 hover:text-prague-gold transition-all"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
      {children}
    </div>
  );
};

export const BlockRenderer = ({
  sectionIndex,
}: {
  sectionIndex: number;
}) => {
  const { control, watch } = useFormContext<GenerationRequest>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: `user_inputs.content_model.sections.${sectionIndex}.blocks` as never,
  });
  const addBlock = (type: "heading" | "rich_text" | "list") => {
    const base = {
      block_id: `block-${Date.now()}`,
      block_type: type,
    };
    if (type === "heading") append({ ...base, content: "" } as never);
    else if (type === "rich_text") append({ ...base, content: "" } as never);
    else if (type === "list") append({ ...base, items: [""] } as never);
  };
  return (
    <div className="space-y-4">
      {fields.map((field, index) => {
        const blockType = watch(
          `user_inputs.content_model.sections.${sectionIndex}.blocks.${index}.block_type` as never
        ) as unknown as string;
        return (
          <BlockWrapper
            key={field.id}
            blockType={blockType}
            onDelete={() => remove(index)}
          >
            {blockType === "heading" && (
              <HeadingEditor index={index} sectionIndex={sectionIndex} />
            )}
            {blockType === "rich_text" && (
              <RichTextEditor index={index} sectionIndex={sectionIndex} />
            )}
            {blockType === "list" && (
              <ListBlockEditor index={index} sectionIndex={sectionIndex} />
            )}
          </BlockWrapper>
        );
      })}
      <div className="flex items-center gap-2 pt-2">
        <button
          type="button"
          onClick={() => addBlock("heading")}
          className="flex items-center gap-1 px-3 py-2 bg-[#355663] hover:bg-[#f5f0e8] rounded text-xs text-white transition-colors"
        >
          <Type className="w-3 h-3" /> Heading
        </button>
        <button
          type="button"
          onClick={() => addBlock("rich_text")}
          className="flex items-center gap-1 px-3 py-2 bg-[#355663] hover:bg-[#f5f0e8] rounded text-xs text-white transition-colors"
        >
          <FileText className="w-3 h-3" /> Rich Text
        </button>
        <button
          type="button"
          onClick={() => addBlock("list")}
          className="flex items-center gap-1 px-3 py-2 bg-[#355663] hover:bg-[#f5f0e8] rounded text-xs text-white transition-colors"
        >
          <List className="w-3 h-3" /> List
        </button>
      </div>
    </div>
  );
};
