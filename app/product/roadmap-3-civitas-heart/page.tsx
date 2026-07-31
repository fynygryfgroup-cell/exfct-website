import type { Metadata } from 'next'
import ProductDossier from '@/components/ProductDossier'
import ProductDemandAction from '@/components/ProductDemandAction'

export const metadata: Metadata = {
  title: "Civitas Heart — The Ethical Kernel — RTFCT",
  description: "The policy oracle above the legal layer. Civitas Heart generates the moral attestation layer that sits above baseline compliance.",
}

export default function ProductCivitasHeartPage() {
  return (
    <ProductDossier
      subtitle="The Ethical Kernel"
      title="Civitas Heart: The Universal AI Heart"
      statusLabel="Roadmap"
      whatItIs="The policy oracle above the legal layer. Ethics as architecture, not afterthought."
      overview={
        <p>
          Compliance is the floor — ethics is the ceiling. Civitas Heart evaluates AI decisions
          against formal moral frameworks — deontological rules, consequentialist evaluations, and
          virtue-based modules — rather than basic statutory checklists. It generates the moral
          attestation layer that sits above baseline legal compliance. For corporate boards, ethics
          committees, and public institutions that must prove they executed the right decision, not
          merely the minimum legal requirement.
        </p>
      }
      features={[
        {
          term: 'Multi-Framework Ethical Engine',
          body: 'Modular evaluation engines incorporating deontology, consequentialism, and virtue ethics methodologies.',
        },
        {
          term: 'Intersectional Bias Detection',
          body: 'Advanced algorithmic evaluation analyzing multi-variable bias beyond standard legal minimums.',
        },
        {
          term: 'Explainable Moral Logic',
          body: 'Generates human-readable reasoning logs detailing why an interaction passed or failed moral policy checks.',
        },
        {
          term: 'Cross-Sector Policy Libraries',
          body: 'Pre-configured ethical profiles tailored for healthcare, financial services, criminal justice, and public education.',
        },
        {
          term: 'Independent Audit Trail',
          body: 'Maintains an independent moral record layer, separate from legal compliance logs, designed for board oversight.',
        },
      ]}
      useCases={{
        heading: 'Institutional Use Cases',
        items: [
          {
            term: 'Healthcare Provider Systems',
            body: 'Ensure AI diagnostic models adhere to medical bioethics beyond standard regulatory clearances.',
          },
          {
            term: 'Justice & Risk Assessment',
            body: 'Audit predictive sentencing or risk-scoring tools for algorithmic fairness and moral integrity.',
          },
          {
            term: 'Educational Institutions',
            body: 'Verify adaptive AI tutoring platforms treat protected demographic groups equitably.',
          },
        ],
      }}
      actions={
        <ProductDemandAction
          action={{
            kind: 'notify',
            label: 'Notify Me',
            product: 'civitas-heart',
            thanks: 'Thank you. We will notify you when Civitas Heart enters general availability.',
          }}
        />
      }
    />
  )
}
