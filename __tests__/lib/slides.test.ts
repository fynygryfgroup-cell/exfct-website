import { slides, Slide } from '@/lib/slides';

describe('slides data', () => {
  it('exports a non-empty array', () => {
    expect(Array.isArray(slides)).toBe(true);
    expect(slides.length).toBeGreaterThan(0);
  });

  it('contains exactly 8 slides', () => {
    expect(slides).toHaveLength(8);
  });

  it('assigns sequential numeric ids starting from 1', () => {
    slides.forEach((s, i) => {
      expect(s.id).toBe(i + 1);
    });
  });

  it.each(slides.map((s) => [s.id, s]))('slide %i has required fields', (_id, s) => {
    const slide = s as Slide;
    expect(typeof slide.label).toBe('string');
    expect(slide.label.length).toBeGreaterThan(0);
    expect(typeof slide.headline).toBe('string');
    expect(slide.headline.length).toBeGreaterThan(0);
    expect(typeof slide.body).toBe('string');
    expect(slide.body.length).toBeGreaterThan(0);
  });

  it.each(slides.map((s) => [s.id, s]))('slide %i has a valid cta', (_id, s) => {
    const slide = s as Slide;
    expect(slide.cta).toBeDefined();
    expect(typeof slide.cta.text).toBe('string');
    expect(slide.cta.text.length).toBeGreaterThan(0);
    expect(typeof slide.cta.href).toBe('string');
    expect(slide.cta.href.startsWith('/')).toBe(true);
  });

  it.each(slides.map((s) => [s.id, s]))('slide %i has a valid panel type', (_id, s) => {
    const slide = s as Slide;
    expect(slide.panel).toBeDefined();
    expect(['image', 'inline']).toContain(slide.panel.type);
  });

  it('image panels have an asset string', () => {
    const imagePanels = slides.filter((s) => s.panel.type === 'image');
    expect(imagePanels.length).toBeGreaterThan(0);
    imagePanels.forEach((s) => {
      expect(typeof s.panel.asset).toBe('string');
      expect(s.panel.asset!.length).toBeGreaterThan(0);
    });
  });

  it('inline panels have a component string', () => {
    const inlinePanels = slides.filter((s) => s.panel.type === 'inline');
    expect(inlinePanels.length).toBeGreaterThan(0);
    inlinePanels.forEach((s) => {
      expect(typeof s.panel.component).toBe('string');
      expect(s.panel.component!.length).toBeGreaterThan(0);
    });
  });

  it('has unique ids', () => {
    const ids = slides.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('has unique labels', () => {
    const labels = slides.map((s) => s.label);
    expect(new Set(labels).size).toBe(labels.length);
  });
});
