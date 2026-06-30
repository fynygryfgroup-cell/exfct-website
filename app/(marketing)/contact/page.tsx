"use client"

export default function ContactPage() {
  return (
    <main className="bg-prague-obsidian text-prague-bone font-body">
      {/* SECTION 1: HERO */}
      <section className="min-h-screen flex flex-col justify-center items-center px-8 lg:px-20 py-20">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-prague-slate font-meta text-sm tracking-wider uppercase mb-6">
            CONTACT
          </p>
          <h1 className="font-display text-5xl lg:text-7xl font-normal mb-6 leading-tight">
            Begin the Conversation.
          </h1>
          <p className="font-body text-xl lg:text-2xl text-prague-bone/60 mb-12 max-w-3xl mx-auto">
            RTFCT is not for everyone. If you believe your organization needs structural AI compliance, we want to hear from you.
          </p>
        </div>
      </section>

      {/* SECTION 2: CONTACT OPTIONS */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-prague-slate font-meta text-sm tracking-wider uppercase mb-4 text-center">
            CONTACT OPTIONS
          </p>
          <h2 className="font-display text-4xl lg:text-5xl font-normal mb-12 text-center leading-tight">
            How to Reach Us.
          </h2>
          <p className="text-prague-bone/60 mb-16 max-w-3xl mx-auto text-center">
            We do not have a sales team. We do not do demos. We have conversations about mutual fit and shared commitment to structural AI compliance.
          </p>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* SOVEREIGN VAULT ONBOARDING */}
            <div className="border border-prague-gold p-8">
              <p className="text-prague-gold font-meta text-sm tracking-wider uppercase mb-4">
                PRIMARY CONTACT
              </p>
              <h3 className="font-display text-2xl font-normal mb-4">Sovereign Vault Onboarding</h3>
              <p className="text-prague-bone/60 mb-6">
                This is the only way to begin using RTFCT Interceptor. It includes technical review, architecture assessment, and mutual fit evaluation.
              </p>
              <p className="text-prague-gold font-meta text-sm tracking-wider uppercase mb-4">
                PROCESS
              </p>
              <ol className="space-y-2 text-prague-bone/60 list-decimal list-inside">
                <li>Submit organization details and AI inventory</li>
                <li>Technical review of your AI system topology</li>
                <li>Architecture compatibility assessment</li>
                <li>Mutual fit evaluation</li>
                <li>Sovereign Vault provisioning and onboarding</li>
              </ol>
              <div className="mt-8">
                <a 
                  href="[VANGUARD_INTAKE_URL]"
                  className="inline-block px-8 py-3 bg-prague-gold text-prague-obsidian hover:brightness-110 transition-all duration-300 font-body text-sm tracking-wider uppercase font-medium"
                >
                  BEGIN ONBOARDING →
                </a>
              </div>
            </div>

            {/* VANGUARD APPLICATION */}
            <div className="border border-prague-slate p-8">
              <p className="text-prague-slate font-meta text-sm tracking-wider uppercase mb-4">
                VANGUARD PROGRAM
              </p>
              <h3 className="font-display text-2xl font-normal mb-4">Vanguard Cohort Application</h3>
              <p className="text-prague-bone/60 mb-6">
                The Vanguard Cohort is a closed consortium of seven General Counsels and CISOs who co-develop the Interceptor roadmap. Five seats remain.
              </p>
              <p className="text-prague-gold font-meta text-sm tracking-wider uppercase mb-4">
                REQUIREMENTS
              </p>
              <ul className="space-y-2 text-prague-bone/60 list-disc list-inside">
                <li>Enterprise organization (500+ employees) OR regulated industry</li>
                <li>AI systems in production or deploying within 6 months</li>
                <li>Significant regulatory compliance obligations</li>
                <li>Willingness to commit to Sovereign Vault tier</li>
                <li>Ability to participate in quarterly roadmap reviews</li>
              </ul>
              <div className="mt-8">
                <a 
                  href="[VANGUARD_INTAKE_URL]"
                  className="inline-block px-8 py-3 border border-prague-slate text-prague-gold hover:bg-prague-slate/20 transition-colors duration-300 font-body text-sm tracking-wider uppercase"
                >
                  APPLY FOR VANGUARD →
                </a>
                <p className="font-meta text-xs text-prague-bone/40 mt-2">Five seats remaining. Wave 1 closes August 2, 2026.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: GENERAL INQUIRIES */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-prague-slate font-meta text-sm tracking-wider uppercase mb-4">
            GENERAL INQUIRIES
          </p>
          <h2 className="font-display text-4xl lg:text-5xl font-normal mb-12 leading-tight">
            For Press, Partnerships, and Other Questions.
          </h2>
          <p className="text-prague-bone/60 mb-16 max-w-3xl">
            If you are a member of the press, a potential partner, or have general questions about RTFCT, please use the appropriate contact method below.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="border border-prague-slate/40 p-6">
              <p className="text-prague-gold font-meta text-sm tracking-wider uppercase mb-2">
                PRESS
              </p>
              <p className="text-prague-bone/60 mb-4">
                For media inquiries, interview requests, and press-related questions.
              </p>
              <p className="text-sm text-prague-bone/40 font-meta">press@rtfct.io</p>
            </div>
            <div className="border border-prague-slate/40 p-6">
              <p className="text-prague-gold font-meta text-sm tracking-wider uppercase mb-2">
                PARTNERSHIPS
              </p>
              <p className="text-prague-bone/60 mb-4">
                For partnership opportunities, integrations, and business development.
              </p>
              <p className="text-sm text-prague-bone/40 font-meta">partners@rtfct.io</p>
            </div>
            <div className="border border-prague-slate/40 p-6">
              <p className="text-prague-gold font-meta text-sm tracking-wider uppercase mb-2">
                GENERAL
              </p>
              <p className="text-prague-bone/60 mb-4">
                For all other inquiries not covered above.
              </p>
              <p className="text-sm text-prague-bone/40 font-meta">info@rtfct.io</p>
            </div>
          </div>
          <p className="font-meta text-xs text-prague-bone/40 mt-8">
            Please note: These email addresses are for specific inquiry types only. For Sovereign Vault onboarding or Vanguard application, please use the dedicated links above. General inquiries sent to these addresses will receive an automated response directing you to the appropriate channel.
          </p>
        </div>
      </section>

      {/* SECTION 4: LOCATION */}
      <section className="py-20 px-8 lg:px-20 bg-prague-obsidian-light">
        <div className="max-w-6xl mx-auto">
          <p className="text-prague-slate font-meta text-sm tracking-wider uppercase mb-4 text-center">
            LOCATION
          </p>
          <h2 className="font-display text-4xl lg:text-5xl font-normal mb-12 text-center leading-tight">
            Where We Are.
          </h2>
          <p className="text-prague-bone/60 mb-16 max-w-3xl mx-auto text-center">
            RTFCT is a distributed organization with team members across multiple time zones. Our infrastructure is global, with enforcement gateways in North America, Europe, and Asia-Pacific.
          </p>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="border border-prague-slate/40 p-6 text-center">
              <p className="text-prague-gold font-meta text-sm tracking-wider uppercase mb-2">
                HEADQUARTERS
              </p>
              <p className="text-prague-bone/60">FYNYGRYF GROUP</p>
              <p className="font-meta text-sm text-prague-bone/40 mt-2">Remote-first organization</p>
            </div>
            <div className="border border-prague-slate/40 p-6 text-center">
              <p className="text-prague-gold font-meta text-sm tracking-wider uppercase mb-2">
                INFRASTRUCTURE
              </p>
              <p className="text-prague-bone/60">Cloudflare Global Network</p>
              <p className="font-meta text-sm text-prague-bone/40 mt-2">250+ edge locations worldwide</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: CTA */}
      <section className="py-20 px-8 lg:px-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-full h-px bg-prague-gold mb-12" />
          <p className="text-prague-slate font-meta text-sm tracking-wider uppercase mb-4">
            READY TO BEGIN
          </p>
          <h2 className="font-display text-4xl lg:text-5xl font-normal mb-8 leading-tight">
            The Conversation Starts Here.
          </h2>
          <p className="text-prague-bone/60 mb-12 max-w-2xl mx-auto">
            Whether you are ready for Sovereign Vault onboarding, interested in the Vanguard Cohort, or just have questions, we are ready to talk.
          </p>
          <a 
            href="[VANGUARD_INTAKE_URL]"
            className="inline-block px-10 py-4 bg-prague-gold text-prague-obsidian hover:brightness-110 transition-all duration-300 font-body text-sm tracking-wider uppercase font-medium"
          >
            BEGIN ONBOARDING →
          </a>
        </div>
      </section>
    </main>
  )
}