const WORD_JOINER = '\u00A0';

const PREPOSITIONS =
  'в|во|на|с|со|к|ко|о|об|обо|от|до|по|за|из|изо|у|без|для|над|под|при|про|через|перед|после|около';

const shortPrepositionPattern = new RegExp(
  `(^|[\\s([{«"„])(${PREPOSITIONS})\\s+(?=[А-Яа-яЁёA-Za-z0-9])`,
  'giu',
);

function shouldSkipTextNode(node: Node) {
  const parent = node.parentElement;

  return (
    !parent ||
    !node.nodeValue?.trim() ||
    Boolean(parent.closest('script, style, textarea, input, select, option, [data-no-typography]'))
  );
}

export function applyNonBreakingPrepositions(root: ParentNode = document.body) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      return shouldSkipTextNode(node) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
    },
  });

  const textNodes: Text[] = [];
  let current = walker.nextNode();

  while (current) {
    textNodes.push(current as Text);
    current = walker.nextNode();
  }

  textNodes.forEach((node) => {
    const nextValue = node.nodeValue?.replace(shortPrepositionPattern, `$1$2${WORD_JOINER}`);

    if (nextValue && nextValue !== node.nodeValue) {
      node.nodeValue = nextValue;
    }
  });
}
