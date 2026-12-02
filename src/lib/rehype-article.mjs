// The article layout for work pages, applied to the rendered Markdown body of a work entry.
// - Each h2 starts a section: the heading hangs in the side column and the text reads in the text column.
// - A section that holds a figure keeps its heading in a row and lets the figure span the full width below.
// - A section whose only block is a classed HTML element (a styled list, a closing line) uses that element as its column.
// - Text in square brackets is a placeholder still to be written or confirmed. It renders as a quiet bracketed note.

const HAS_PLACEHOLDER = /\[[^[\]]+\]/;
const PLACEHOLDER = /\[([^[\]]+)\]/g;
const SKIP = new Set(['a', 'code', 'pre', 'script', 'style', 'svg', 'textarea']);

const element = (tagName, properties = {}, children = []) => ({ type: 'element', tagName, properties, children });
const text = (value) => ({ type: 'text', value });
const isElement = (node, tagName) => node?.type === 'element' && (!tagName || node.tagName === tagName);
const isBlock = (node) => node.type !== 'comment' && !(node.type === 'text' && !node.value.trim());
const textOf = (node) => (node.type === 'text' ? node.value : (node.children ?? []).map(textOf).join(''));
const slug = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function addClass(node, ...names) {
  const current = node.properties.className ?? [];
  const list = Array.isArray(current) ? current : String(current).split(/\s+/);
  node.properties.className = [...new Set([...list, ...names])].filter(Boolean);
}

function placeholders(node) {
  if (!node.children) return;
  const children = [];
  for (const child of node.children) {
    if (child.type === 'text' && HAS_PLACEHOLDER.test(child.value)) {
      let last = 0;
      for (const match of child.value.matchAll(PLACEHOLDER)) {
        if (match.index > last) children.push(text(child.value.slice(last, match.index)));
        const open = element('span', { className: ['br'] }, [text('[')]);
        const close = element('span', { className: ['br'] }, [text(']')]);
        children.push(element('span', { className: ['tbc'] }, [open, text(match[1]), close]));
        last = match.index + match[0].length;
      }
      if (last < child.value.length) children.push(text(child.value.slice(last)));
      continue;
    }
    if (isElement(child) && !SKIP.has(child.tagName)) placeholders(child);
    children.push(child);
  }
  node.children = children;
}

function section(heading, nodes) {
  const blocks = nodes.filter(isBlock);
  const id = heading.properties.id || slug(textOf(heading));
  heading.properties.id = id;
  addClass(heading, 'side', 'heading');
  const labelledBy = { ariaLabelledBy: [id] };
  if (blocks.some((node) => isElement(node, 'figure'))) {
    const row = element('div', { className: ['row'] }, [heading]);
    return element('section', { className: ['case-section'], ...labelledBy }, [row, ...blocks]);
  }
  if (blocks.length === 1 && isElement(blocks[0]) && blocks[0].properties.className) {
    addClass(blocks[0], 'text');
    return element('section', { className: ['case-section', 'row'], ...labelledBy }, [heading, blocks[0]]);
  }
  const column = element('div', { className: ['text', 'prose'] }, blocks);
  return element('section', { className: ['case-section', 'row'], ...labelledBy }, [heading, column]);
}

export default function rehypeArticle() {
  return (tree) => {
    placeholders(tree);
    const out = [];
    let heading = null;
    let nodes = [];
    const flush = () => {
      if (heading) {
        out.push(section(heading, nodes));
      } else if (nodes.some(isBlock)) {
        const column = element('div', { className: ['text', 'prose'] }, nodes.filter(isBlock));
        out.push(element('div', { className: ['case-section', 'row'] }, [column]));
      }
      heading = null;
      nodes = [];
    };
    for (const node of tree.children) {
      if (isElement(node, 'h2')) {
        flush();
        heading = node;
      } else {
        nodes.push(node);
      }
    }
    flush();
    tree.children = out;
  };
}
