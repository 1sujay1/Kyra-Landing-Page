// Phase 1 layout: tap or press Enter on a farm to see its details. Desktop fills the side
// panel; phones open the farm pop-up. The neon frame pauses while the section is off screen.

import { $, openDialog, closeDialog, setupDialog } from './lib';

const SQFT_PER_CENT = 435.6;

export function initLayout() {
  const root = $('#layout');
  const tpl = $<HTMLTemplateElement>('#farm-detail-tpl');
  const dlg = $<HTMLDialogElement>('#farm-dialog');
  if (!root || !tpl || !dlg) return;
  setupDialog(dlg);

  const summary = $('[data-layout-summary]', root)!;
  const detail = $('[data-layout-detail]', root)!;
  const dlgBody = $('[data-farm-dialog-body]', dlg)!;
  const desktop = matchMedia('(min-width: 1024px)');
  let current: SVGGElement | null = null;

  const render = (g: SVGGElement) => {
    const id = g.dataset.farm!;
    const cents = Number(g.dataset.cents);
    const sold = g.dataset.sold === '1';
    const node = tpl.content.cloneNode(true) as DocumentFragment;
    const set = (k: string, v: string) => { const el = node.querySelector<HTMLElement>(`[data-f="${k}"]`); if (el) el.textContent = v; };
    set('id', id);
    set('cents', String(cents));
    set('sqft', Math.round(cents * SQFT_PER_CENT).toLocaleString('en-IN'));
    set('status', sold ? 'Sold out' : 'Available');
    node.querySelector('[data-f="status"]')!.classList.add(sold ? 'is-sold' : 'is-available');
    set('cta', sold ? 'Ask about available farms' : `Enquire about Farm ${id}`);
    return node;
  };

  const select = (g: SVGGElement) => {
    current?.classList.remove('is-selected');
    current = g;
    g.classList.add('is-selected');
    if (desktop.matches) {
      detail.replaceChildren(render(g));
      summary.hidden = true;
      detail.hidden = false;
    } else {
      dlgBody.replaceChildren(render(g));
      openDialog(dlg, g);
    }
  };

  const clear = () => {
    current?.classList.remove('is-selected');
    current = null;
    detail.hidden = true;
    detail.replaceChildren();
    summary.hidden = false;
  };

  root.addEventListener('click', (e) => {
    const t = e.target as Element;
    const g = t.closest<SVGGElement>('.farm');
    if (g) select(g);
    else if (t.closest('[data-farm-close]')) clear();
  });
  root.addEventListener('keydown', (e) => {
    const g = (e.target as Element).closest?.<SVGGElement>('.farm');
    if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); select(g); }
  });

  dlg.addEventListener('close', () => { current?.classList.remove('is-selected'); current = null; });
  // "Enquire" in the pop-up: close it so the booking form opens on its own
  dlg.addEventListener('click', (e) => { if ((e.target as Element).closest('[data-open-lead]')) closeDialog(dlg); });

  new IntersectionObserver(([e]) => root.classList.toggle('is-offscreen', !e.isIntersecting)).observe(root);
}
