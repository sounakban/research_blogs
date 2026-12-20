// | Numbers a post's figures when the site is built, so captions and in-text references stay
// |  correct when figures are added or reordered. A plugin for Sätteri, Astro's Markdown and MDX
// |  processor (`processor` in astro.config.mjs).
// |  - Every `<Figure>` gets the next number, in page order, passed to it as `figureNumber`;
// |    the component prints it at the start of the caption.
// |  - A link with no text that points at a figure's `id`, such as `[](#task-overview)`,
// |    gets the text "Figure N".
// |  - The build stops if such a link points at an id that no figure has, or if two figures
// |    share an id, so a typo cannot publish an empty or wrong link.
// | Everything happens in the `before` hook, which sees the whole post at once: a link can come
// |  before the figure it points at, so every figure is numbered before any link is filled in.

const FIGURE_COMPONENT = 'Figure';

// | Calls `visit` on `node` and every node below it, parents before children; that is page
// |  order, because a node's children are stored in the order they appear.
function walk(node, visit) {
  visit(node);
  for (const child of node.children ?? []) {
    walk(child, visit);
  }
}

function failBuild(ctx, message) {
  throw new Error(`${ctx.fileURL?.pathname ?? 'A post'}: ${message}`);
}

export const figureNumbers = {
  name: 'figure-numbers',
  before(root, ctx) {
    const numberById = new Map();
    const emptyFigureLinks = [];
    let figureCount = 0;

    walk(root, (node) => {
      if (node.type === 'mdxJsxFlowElement' && node.name === FIGURE_COMPONENT) {
        figureCount += 1;
        ctx.setAttribute(node, 'figureNumber', String(figureCount));
        const idAttribute = node.attributes.find((a) => a.type === 'mdxJsxAttribute' && a.name === 'id');
        if (typeof idAttribute?.value !== 'string') {
          return;
        }
        if (numberById.has(idAttribute.value)) {
          failBuild(ctx, `two figures have id="${idAttribute.value}"; each figure's id must be unique.`);
        }
        numberById.set(idAttribute.value, figureCount);
      } else if (node.type === 'link' && node.children.length === 0 && node.url.startsWith('#')) {
        emptyFigureLinks.push(node);
      }
    });

    for (const link of emptyFigureLinks) {
      const id = link.url.slice(1);
      const figureNumber = numberById.get(id);
      if (figureNumber === undefined) {
        failBuild(ctx, `the link [](#${id}) has no text, and no <Figure> has id="${id}" to number it from.`);
      }
      ctx.appendChild(link, { type: 'text', value: `Figure ${figureNumber}` });
    }
  },
};
