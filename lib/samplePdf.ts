import { PDFDocument, StandardFonts, rgb } from 'pdf-lib'

export interface PdfSection {
  heading: string
  paragraphs: string[]
}

export interface SamplePdfSpec {
  docTitle: string
  subtitle: string
  sections: PdfSection[]
}

// Build a simple, on-brand sample document PDF (used for the HOW TO "Sample MSA"
// and "Sample SLA" downloads). Pure pdf-lib — no Playwright — so it runs at the
// edge. Returns raw PDF bytes.
export async function buildSamplePdf(spec: SamplePdfSpec): Promise<Uint8Array> {
  const doc = await PDFDocument.create()
  doc.setTitle(spec.docTitle)
  doc.setAuthor('CIVITAS LLC')
  doc.setSubject(spec.subtitle)

  const font = await doc.embedFont(StandardFonts.Helvetica)
  const bold = await doc.embedFont(StandardFonts.HelveticaBold)

  const PAGE_W = 612
  const PAGE_H = 792
  const MARGIN = 64
  const MAX_W = PAGE_W - MARGIN * 2
  const ink = rgb(0.06, 0.12, 0.16) // Obsidian-ish
  const gold = rgb(0.75, 0.64, 0.35)

  let page = doc.addPage([PAGE_W, PAGE_H])
  let y = PAGE_H - MARGIN

  const newPage = () => {
    page = doc.addPage([PAGE_W, PAGE_H])
    y = PAGE_H - MARGIN
  }

  const wrap = (text: string, size: number, f: typeof font): string[] => {
    const words = text.split(/\s+/)
    const lines: string[] = []
    let line = ''
    for (const w of words) {
      const test = line ? `${line} ${w}` : w
      if (f.widthOfTextAtSize(test, size) > MAX_W && line) {
        lines.push(line)
        line = w
      } else {
        line = test
      }
    }
    if (line) lines.push(line)
    return lines
  }

  const draw = (text: string, size: number, f: typeof font, color = ink, gap = 4) => {
    for (const line of wrap(text, size, f)) {
      if (y < MARGIN + size) newPage()
      page.drawText(line, { x: MARGIN, y, size, font: f, color })
      y -= size + gap
    }
  }

  draw(spec.docTitle, 22, bold, ink, 8)
  draw(spec.subtitle, 11, font, gold, 6)
  y -= 8
  page.drawLine({
    start: { x: MARGIN, y },
    end: { x: PAGE_W - MARGIN, y },
    thickness: 1,
    color: gold,
  })
  y -= 24

  draw(
    'SAMPLE DOCUMENT — for illustration only. Not a binding agreement. Refer to the current published version for contractual terms.',
    9,
    font,
    gold,
    6
  )
  y -= 16

  spec.sections.forEach((section, i) => {
    if (y < MARGIN + 60) newPage()
    draw(`${i + 1}. ${section.heading}`, 13, bold, ink, 6)
    y -= 2
    for (const p of section.paragraphs) {
      draw(p, 10.5, font, ink, 4)
      y -= 8
    }
    y -= 6
  })

  return doc.save()
}
