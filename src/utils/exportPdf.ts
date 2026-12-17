import { getFontEmbedCSS, toCanvas } from 'html-to-image';
import { jsPDF } from 'jspdf';

const PDF_FILENAME = '서지효_백엔드개발자_포트폴리오.pdf';
const CAPTURE_STAGE_WIDTH = 880;
const STAGE_PAD_X = 6;

interface PrintableBlock {
  element: HTMLElement;
  isContainer: boolean;
}

interface LinkBox {
  url: string;
  xRatio: number;
  yRatio: number;
  wRatio: number;
  hRatio: number;
}

interface RenderedBlock {
  canvas: HTMLCanvasElement;
  links: LinkBox[];
}

function createCaptureStage(): HTMLDivElement {
  const stage = document.createElement('div');
  stage.setAttribute('aria-hidden', 'true');
  stage.style.cssText = [
    'position: fixed',
    'left: -20000px',
    'top: 0',
    `width: ${CAPTURE_STAGE_WIDTH}px`,
    'margin: 0',
    'padding: 0',
    'background: #FFFFFF',
    'pointer-events: none',
    'z-index: -1',
  ].join(';');
  document.body.appendChild(stage);
  return stage;
}

function prepareBlockClone(block: PrintableBlock): HTMLElement {
  const { element, isContainer } = block;
  const sourceComputed = window.getComputedStyle(element);
  const clone = element.cloneNode(true) as HTMLElement;

  clone.querySelectorAll('.no-print').forEach((node) => node.remove());

  if (isContainer) {
    clone.classList.remove('max-w-[920px]', 'mx-auto', 'px-5', 'sm:px-6');
  }

  clone.style.setProperty('margin', '0', 'important');
  clone.style.setProperty('margin-inline', '0', 'important');
  clone.style.setProperty('margin-inline-start', '0', 'important');
  clone.style.setProperty('margin-inline-end', '0', 'important');
  clone.style.setProperty('width', '100%', 'important');
  clone.style.setProperty('inline-size', '100%', 'important');
  clone.style.setProperty('max-width', 'none', 'important');
  clone.style.setProperty('max-inline-size', 'none', 'important');
  clone.style.setProperty('box-sizing', 'border-box', 'important');
  clone.style.setProperty('padding-left', `${STAGE_PAD_X}px`, 'important');
  clone.style.setProperty('padding-right', `${STAGE_PAD_X}px`, 'important');
  clone.style.setProperty('padding-inline-start', `${STAGE_PAD_X}px`, 'important');
  clone.style.setProperty('padding-inline-end', `${STAGE_PAD_X}px`, 'important');

  if (isContainer) {
    clone.style.setProperty('padding-top', '4px', 'important');
    clone.style.setProperty('padding-bottom', '4px', 'important');
  } else {
    clone.style.setProperty('padding-top', sourceComputed.paddingTop, 'important');
    clone.style.setProperty('padding-bottom', sourceComputed.paddingBottom, 'important');
    clone.style.setProperty('border-top-width', sourceComputed.borderTopWidth, 'important');
    clone.style.setProperty('border-top-style', sourceComputed.borderTopStyle, 'important');
    clone.style.setProperty('border-top-color', sourceComputed.borderTopColor, 'important');
    clone.style.setProperty('border-bottom-width', sourceComputed.borderBottomWidth, 'important');
    clone.style.setProperty('border-bottom-style', sourceComputed.borderBottomStyle, 'important');
    clone.style.setProperty('border-bottom-color', sourceComputed.borderBottomColor, 'important');
  }

  return clone;
}

function collectBlockLinks(
  clone: HTMLElement,
  cloneRect: DOMRect,
  captureWidth: number,
  captureHeight: number
): LinkBox[] {
  const links: LinkBox[] = [];
  const anchors = clone.querySelectorAll<HTMLAnchorElement>('a[href]');

  anchors.forEach((anchor) => {
    const href = anchor.getAttribute('href')?.trim();
    if (!href || !/^https?:\/\//i.test(href)) return;

    const anchorRect = anchor.getBoundingClientRect();
    if (anchorRect.width <= 0 || anchorRect.height <= 0) return;

    const pad = 2;
    const relX = Math.max(0, anchorRect.left - cloneRect.left - pad);
    const relY = Math.max(0, anchorRect.top - cloneRect.top - pad);
    const relW = Math.min(captureWidth - relX, anchorRect.width + pad * 2);
    const relH = Math.min(captureHeight - relY, anchorRect.height + pad * 2);

    if (relW <= 0 || relH <= 0) return;

    links.push({
      url: href,
      xRatio: relX / captureWidth,
      yRatio: relY / captureHeight,
      wRatio: relW / captureWidth,
      hRatio: relH / captureHeight,
    });
  });

  return links;
}

async function renderBlockToCanvas(
  block: PrintableBlock,
  stage: HTMLDivElement,
  fontEmbedCSS: string | null
): Promise<RenderedBlock> {
  const clone = prepareBlockClone(block);
  stage.replaceChildren(clone);

  const rect = clone.getBoundingClientRect();
  const captureWidth = Math.max(
    CAPTURE_STAGE_WIDTH,
    Math.ceil(rect.width),
    Math.ceil(clone.scrollWidth)
  );
  const captureHeight = Math.max(
    1,
    Math.ceil(rect.height),
    Math.ceil(clone.scrollHeight)
  );

  const links = collectBlockLinks(clone, rect, captureWidth, captureHeight);

  const options = {
    pixelRatio: 2,
    width: captureWidth,
    height: captureHeight,
    backgroundColor: '#FFFFFF',
    cacheBust: true,
    ...(fontEmbedCSS !== null ? { fontEmbedCSS } : { skipFonts: true }),
    style: {
      margin: '0',
      width: `${captureWidth}px`,
      maxWidth: 'none',
    },
  };

  let canvas: HTMLCanvasElement;
  try {
    canvas = await toCanvas(clone, options);
  } catch {
    canvas = await toCanvas(clone, { ...options, fontEmbedCSS: undefined, skipFonts: true });
  }

  return { canvas, links };
}

function collectPrintableBlocks(): PrintableBlock[] {
  const blocks: PrintableBlock[] = [];

  const heroInner = document.querySelector<HTMLElement>('section#top > div');
  if (heroInner) blocks.push({ element: heroInner, isContainer: true });

  const introduceInner = document.querySelector<HTMLElement>('section#introduce > div');
  if (introduceInner) blocks.push({ element: introduceInner, isContainer: true });

  const projectsHeader = document.querySelector<HTMLElement>('section#projects > div > div:first-child');
  if (projectsHeader) blocks.push({ element: projectsHeader, isContainer: false });

  const projectArticles = document.querySelectorAll<HTMLElement>('section#projects article');
  projectArticles.forEach((article) => blocks.push({ element: article, isContainer: false }));

  const skillsHeader = document.querySelector<HTMLElement>('section#skills > div > div:first-child');
  if (skillsHeader) blocks.push({ element: skillsHeader, isContainer: false });

  const skillRows = document.querySelectorAll<HTMLElement>('section#skills [data-pdf-skill-row]');
  if (skillRows.length > 0) {
    skillRows.forEach((row) => blocks.push({ element: row, isContainer: false }));
  } else {
    const skillsInner = document.querySelector<HTMLElement>('section#skills > div');
    if (skillsInner) blocks.push({ element: skillsInner, isContainer: true });
  }

  const certInner = document.querySelector<HTMLElement>('section#certification > div');
  if (certInner) blocks.push({ element: certInner, isContainer: true });

  return blocks;
}

export async function exportPortfolioPdf(): Promise<void> {
  const root = document.documentElement;
  root.classList.add('pdf-exporting');
  const stage = createCaptureStage();

  try {
    if (document.fonts?.ready) {
      await document.fonts.ready;
    }

    const blocks = collectPrintableBlocks();
    if (blocks.length === 0) {
      return;
    }

    let fontEmbedCSS: string | null = null;
    try {
      fontEmbedCSS = await getFontEmbedCSS(document.body, { cacheBust: true });
    } catch {
      fontEmbedCSS = null;
    }

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true,
    });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const marginX = 14;
    const marginY = 14;
    const contentWidth = pageWidth - marginX * 2;
    const maxY = pageHeight - marginY;
    const blockGapMm = 4;

    let cursorY = marginY;

    for (const block of blocks) {
      const { canvas, links } = await renderBlockToCanvas(block, stage, fontEmbedCSS);
      if (canvas.width === 0 || canvas.height === 0) continue;

      const imgHeightMm = (canvas.height * contentWidth) / canvas.width;
      const imgData = canvas.toDataURL('image/png');

      if (cursorY > marginY && cursorY + imgHeightMm > maxY) {
        pdf.addPage();
        cursorY = marginY;
      }

      let drawX = marginX;
      const drawY = cursorY;
      let drawWidth = contentWidth;
      let drawHeight = imgHeightMm;

      if (imgHeightMm > maxY - marginY) {
        const scale = (maxY - marginY) / imgHeightMm;
        drawWidth = contentWidth * scale;
        drawHeight = imgHeightMm * scale;
        drawX = marginX + (contentWidth - drawWidth) / 2;
      }

      pdf.addImage(imgData, 'PNG', drawX, drawY, drawWidth, drawHeight, undefined, 'FAST');

      for (const link of links) {
        pdf.link(
          drawX + link.xRatio * drawWidth,
          drawY + link.yRatio * drawHeight,
          link.wRatio * drawWidth,
          link.hRatio * drawHeight,
          { url: link.url }
        );
      }

      cursorY += drawHeight + blockGapMm;
    }

    pdf.save(PDF_FILENAME);
  } finally {
    stage.remove();
    root.classList.remove('pdf-exporting');
  }
}
