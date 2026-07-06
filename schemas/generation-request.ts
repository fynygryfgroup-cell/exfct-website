import { z } from "zod";

const uuidSchema = z.string().uuid().or(z.string().min(1));
const isoDateSchema = z.string().datetime();

const RequestMetaSchema = z.object({
  request_id: uuidSchema,
  idempotency_key: z.string(),
  submitted_at: isoDateSchema,
  source_system: z.literal("brand-center-ui").default("brand-center-ui"),
  dry_run: z.boolean().default(false),
  priority: z.enum(["low", "normal", "high", "critical"]),
  submitted_by: z.object({
    user_id: z.string(),
    name: z.string(),
    email: z.string().email(),
    role: z.string(),
  }),
});

const OrganizationSchema = z.object({
  org_id: z.string(),
  business_unit: z.string(),
  department: z.string(),
  cost_center: z.string(),
  project_code: z.string(),
});

const IntentSchema = z.object({
  collateral_type: z.enum(["brochure", "onepager", "invoice", "presentation", "social_asset"]),
  subtype: z.string(),
  campaign_id: z.string().optional(),
  audiences: z.array(z.string()),
  channels: z.array(z.enum(["print", "web", "internal", "social", "email"])),
  goal: z.string(),
  deadline: isoDateSchema,
});

const GuardrailsSchema = z.object({
  lock_logo: z.boolean(),
  lock_primary_colors: z.boolean(),
  allow_custom_imagery: z.boolean(),
  allowed_template_ids: z.array(z.string()),
  forbidden_components: z.array(z.string()),
  min_font_size_pt: z.number().min(6),
  max_pages: z.number(),
});

const BrandContextSchema = z.object({
  brand_system: z.string(),
  brand_version: z.string(),
  theme: z.string().default("default"),
  locale: z.string().default("en-US"),
  token_sets: z.array(z.string()),
  guardrails: GuardrailsSchema,
  token_overrides: z.object({
    allowed: z.boolean(),
    overrides: z.record(z.string(), z.string()).optional(),
  }),
});

const HeadingBlock = z.object({
  block_id: z.string(),
  block_type: z.literal("heading"),
  content: z.string().min(1, "Heading cannot be empty"),
});

const RichTextBlock = z.object({
  block_id: z.string(),
  block_type: z.literal("rich_text"),
  content: z.string(),
});

const ListBlock = z.object({
  block_id: z.string(),
  block_type: z.literal("list"),
  items: z.array(z.string().min(1, "List item cannot be empty")),
});

const BlockSchema = z.discriminatedUnion("block_type", [
  HeadingBlock,
  RichTextBlock,
  ListBlock,
]);

const SectionSchema = z.object({
  section_id: z.string(),
  label: z.string(),
  blocks: z.array(BlockSchema),
});

const ContentModelSchema = z.object({
  title: z.string(),
  subtitle: z.string().optional(),
  sections: z.array(SectionSchema),
  legal: z.object({
    disclaimer: z.string().optional(),
    copyright: z.string().optional(),
  }).optional(),
});

const UserInputsSchema = z.object({
  selected_template_id: z.string(),
  design_choices: z.object({
    layout_variant: z.string(),
    density: z.string(),
    tone: z.string(),
    image_style: z.string(),
    cta_style: z.string(),
  }),
  content_model: ContentModelSchema,
});

const AssetUploadSchema = z.object({
  upload_id: z.string(),
  filename: z.string(),
  mime_type: z.string(),
  size_bytes: z.number().optional(),
  temp_uri: z.string(),
});

const AssetReferenceSchema = z.object({
  ref_id: z.string(),
  type: z.enum(["logo", "hero", "icon", "background", "chart", "diagram"]),
  uri: z.string(),
  caption: z.string().optional(),
});

const AssetsSchema = z.object({
  uploads: z.array(AssetUploadSchema).default([]),
  references: z.array(AssetReferenceSchema).default([]),
});

const GenerationPlanSchema = z.object({
  output_formats: z.array(z.enum(["pdf", "html", "pptx", "docx", "png", "svg"])),
  variants: z.array(z.object({
    variant_id: z.string(),
    label: z.string(),
    template_id: z.string(),
    content_transforms: z.record(z.string(), z.string()).optional(),
  })).optional(),
  quality: z.enum(["draft", "standard", "high", "print"]),
  color_mode: z.enum(["rgb", "cmyk", "grayscale"]),
  bleed_mm: z.number().optional(),
  slug: z.string().optional(),
  accessibility: z.object({
    tagged_pdf: z.boolean().default(false),
    alt_text_policy: z.enum(["auto", "manual", "skip"]),
  }),
});

const PublishingPlanSchema = z.object({
  approval: z.object({
    required: z.boolean(),
    workflow_id: z.string().optional(),
    auto_publish_on_approval: z.boolean().default(false),
  }),
  destinations: z.array(z.object({
    channel: z.enum(["s3", "gitlab_pages", "sharepoint", "dropbox", "email"]),
    config: z.record(z.string(), z.string()).optional(),
  })).default([]),
  notifications: z.array(z.object({
    channel: z.enum(["email", "slack", "teams", "webhook"]),
    on: z.array(z.enum(["submitted", "approved", "published", "failed", "rejected"])),
    target: z.string(),
  })).default([]),
});

export const GenerationRequestSchema = z.object({
  $schema: z.string().optional(),
  schema_version: z.string().default("1.0.1"),
  request_meta: RequestMetaSchema,
  organization: OrganizationSchema,
  intent: IntentSchema,
  brand_context: BrandContextSchema,
  user_inputs: UserInputsSchema,
  assets: AssetsSchema,
  generation_plan: GenerationPlanSchema,
  publishing_plan: PublishingPlanSchema,
});

export const ComposerFormSchema = z.object({
  organization: OrganizationSchema,
  intent: IntentSchema,
  brand_context: BrandContextSchema,
  user_inputs: UserInputsSchema,
  assets: AssetsSchema,
  generation_plan: GenerationPlanSchema,
  publishing_plan: PublishingPlanSchema,
});

export type GenerationRequest = z.infer<typeof GenerationRequestSchema>;
export type ComposerForm = z.infer<typeof ComposerFormSchema>;
export type Block = z.infer<typeof BlockSchema>;
export type Section = z.infer<typeof SectionSchema>;
