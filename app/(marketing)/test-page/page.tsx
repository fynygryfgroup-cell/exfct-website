import {
  SplitSliderContainer,
  SectionHeader,
  CTAButton,
  CoverageTable,
  PricingCard,
  DisplayText,
  BodyText,
  MetaText,

  GavelIcon,
  FortressIcon,
  HIPAABadgeIcon,
  VaultIcon,
  LegalGavelIcon,
  CorporateBuildingIcon,
  CheckmarkIcon,
  LockIcon,
  ClockIcon,
} from "@/components/marketing"

export default function TestPage() {
  return (
    <div className="flex">
      {/* Main Content */}
      <div className="w-full">
        {/* Section: Typography */}
        <section className="p-8 md:p-12 border-b border-prague-slate/20">
          <MetaText as="div" className="mb-6">
            Typography Components
          </MetaText>

          <DisplayText as="h1" className="text-[48px] mb-4">
            The Era of Aspirational Governance is Over
          </DisplayText>

          <DisplayText as="h2" className="text-[36px] mb-4">
            Structural AI Coverage Infrastructure
          </DisplayText>

          <BodyText className="mb-4">
            RTFCT provides the cryptographic evidence substrate to prove your
            coverage, eliminate risk, and future-proof your business. Every AI
            interaction is immutably logged for 1,095 days.
          </BodyText>

          <MetaText as="p" className="mb-2">
            Last updated: 2026-06-30T00:00:00Z
          </MetaText>
          <MetaText as="p">
            Retention period: 1,095 days | Coverage: SB 24-205
          </MetaText>
        </section>

        {/* Section: SectionHeader */}
        <section className="p-8 md:p-12 border-b border-prague-slate/20">
          <MetaText as="div" className="mb-6">
            Section Header Component
          </MetaText>

          <SectionHeader
            headline="Why Reasonable Effort Fails in 2026"
            subhead="Regulators do not care about your policies - they care about your proof. And if you cannot prove it, you cannot defend it."
            accentRule
          />
        </section>

        {/* Section: CTA Buttons */}
        <section className="p-8 md:p-12 border-b border-prague-slate/20">
          <MetaText as="div" className="mb-6">
            CTA Button Variants
          </MetaText>

          <div className="flex flex-wrap gap-4">
            <CTAButton href="#">Calculate Your Risk</CTAButton>
            <CTAButton href="#" variant="outlined">
              See Pricing
            </CTAButton>
            <CTAButton variant="filled">Book a Demo</CTAButton>
            <CTAButton variant="outlined">View Developer Docs</CTAButton>
          </div>
        </section>

        {/* Section: Coverage Table */}
        <section className="p-8 md:p-12 border-b border-prague-slate/20">
          <MetaText as="div" className="mb-6">
            Coverage Table Component
          </MetaText>

          <CoverageTable
            headers={["Aspirational Governance", "Structural Coverage (RTFCT)"]}
            rows={[
              ["We have a policy.", "We have cryptographic proof."],
              ["We will audit later.", "We enforce in real time."],
              ["Trust us.", "Prove it."],
              ["Reactive", "Proactive"],
              ["Vulnerable to fines", "Audit-ready"],
            ]}
          />

          <div className="mt-8">
            <CoverageTable
              headers={["Feature", "Details"]}
              rows={[
                ["Deployment", "Shared (Multi-tenant) or Isolated (Single-tenant)"],
                ["Latency", "Zero (Asynchronous Sidecar)"],
                ["Retention", "1,095 days (3 years)"],
                ["Integration", "OpenAI, Anthropic, Mistral, Custom Models"],
                ["Coverage", "SB 24-205, TRAIGA, AB 2013, SB 942, HIPAA, GLBA"],
              ]}
            />
          </div>
        </section>

        {/* Section: Pricing Cards */}
        <section className="p-8 md:p-12 border-b border-prague-slate/20">
          <MetaText as="div" className="mb-6">
            Pricing Card Component
          </MetaText>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <PricingCard
              tier="Community Substrate"
              price="$3,000"
              period="/mo"
              description="For startups building responsibly with AI."
              features={[
                "Cryptographic logging",
                "1,095-day retention",
                "Shared infrastructure",
                "Email support",
              ]}
              ctaLabel="GET STARTED"
              ctaHref="#"
            />
            <PricingCard
              tier="Fortress"
              price="$15,000"
              period="/mo"
              description="For enterprises requiring isolated coverage."
              features={[
                "Dedicated infrastructure",
                "Real-time policy enforcement",
                "Custom BYOP ruleset",
                "Slack channel support",
              ]}
              ctaLabel="CONTACT SALES"
              ctaHref="#"
              highlighted
            />
            <PricingCard
              tier="Sovereign"
              price="$250,000"
              period="/yr"
              description="Single-tenant sovereign infrastructure."
              features={[
                "Sovereign data residency",
                "Dedicated Slack channel",
                "Personalized onboarding",
                "PagerDuty escalation",
              ]}
              ctaLabel="APPLY NOW"
              ctaHref="#"
            />
            <PricingCard
              tier="Sub-Vault"
              price="$150,000"
              period="/yr"
              description="White-label coverage for legal practices."
              features={[
                "Multi-client management",
                "eDiscovery integration",
                "Custom branding",
                "Wholesale licensing",
              ]}
              ctaLabel="REQUEST ACCESS"
              ctaHref="#"
            />
          </div>
        </section>

        {/* Section: Split Slider */}
        <section className="border-b border-prague-slate/20">
          <div className="p-8 md:p-12 pb-0">
            <MetaText as="div" className="mb-6">
              Split Slider Container (scroll-snap)
            </MetaText>
          </div>

          <SplitSliderContainer>
            <div className="text-center max-w-2xl">
              <SectionHeader
                headline="The Era of Aspirational Governance is Over"
                subhead="Colorado SB 24-205, Texas TRAIGA, and California's AB 2013 have closed the window for reasonable effort."
                accentRule
              />
              <div className="mt-8">
                <CTAButton href="#">Calculate Your Risk</CTAButton>
              </div>
            </div>

            <div className="text-center max-w-2xl">
              <SectionHeader
                headline="We Built the Structural Layer for AI Coverage"
                subhead="RTFCT's cryptographic substrate turns coverage from a suggestion into a mathematical certainty."
                accentRule
              />
              <div className="mt-8">
                <CTAButton href="#" variant="outlined">
                  See How It Works
                </CTAButton>
              </div>
            </div>

            <div className="text-center max-w-2xl">
              <SectionHeader
                headline="The Coverage Window is Closing"
                subhead="Colorado's SB 24-205 is already in effect. Texas and California are next. Are you ready?"
                accentRule
              />
              <div className="mt-8">
                <CTAButton href="#">Get a Coverage Audit</CTAButton>
              </div>
            </div>
          </SplitSliderContainer>
        </section>

        {/* Section: SVG Icons */}
        <section className="p-8 md:p-12">
          <MetaText as="div" className="mb-6">
            SVG Asset Icons (Prague Geometric Style)
          </MetaText>

          <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-6">
            <div className="flex flex-col items-center gap-2">
              <GavelIcon size={48} />
              <MetaText>Gavel</MetaText>
            </div>
            <div className="flex flex-col items-center gap-2">
              <FortressIcon size={48} />
              <MetaText>Fortress</MetaText>
            </div>
            <div className="flex flex-col items-center gap-2">
              <HIPAABadgeIcon size={48} />
              <MetaText>HIPAA</MetaText>
            </div>
            <div className="flex flex-col items-center gap-2">
              <VaultIcon size={48} />
              <MetaText>Vault</MetaText>
            </div>
            <div className="flex flex-col items-center gap-2">
              <LegalGavelIcon size={48} />
              <MetaText>Legal</MetaText>
            </div>
            <div className="flex flex-col items-center gap-2">
              <CorporateBuildingIcon size={48} />
              <MetaText>Corporate</MetaText>
            </div>
            <div className="flex flex-col items-center gap-2">
              <CheckmarkIcon size={48} />
              <MetaText>Check</MetaText>
            </div>
            <div className="flex flex-col items-center gap-2">
              <LockIcon size={48} />
              <MetaText>Lock</MetaText>
            </div>
            <div className="flex flex-col items-center gap-2">
              <ClockIcon size={48} />
              <MetaText>Clock</MetaText>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
