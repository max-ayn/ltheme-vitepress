import type MarkdownIt = require("markdown-it");

type StateBlock = MarkdownIt.StateBlock;
type StateInline = MarkdownIt.StateInline;
type Token = MarkdownIt.Token;

function hashText(text: string): string {
  let hash = 0;
  for (const char of text) hash = (hash * 31 + char.codePointAt(0)!) >>> 0;
  return hash.toString(36);
}

export function tufteSidenotePlugin(md: MarkdownIt): void {
  md.inline.ruler.after("emphasis", "tufte-sidenote", (state: StateInline, silent: boolean) => {
    const start = state.pos;
    const src = state.src;

    if (src.charCodeAt(start) !== 0x5e || src.charCodeAt(start + 1) !== 0x5b) {
      return false;
    }

    // Scan for the sidenote's closing `]`, tracking bracket depth so that a
    // nested `[...]` — e.g. a Markdown link inside the note — doesn't terminate
    // it early. Escaped brackets (`\[`, `\]`) are skipped.
    let pos = start + 2;
    let depth = 1;
    while (pos < state.posMax) {
      const code = src.charCodeAt(pos);
      if (code === 0x5c) {
        pos += 2;
        continue;
      }
      if (code === 0x5b) {
        depth += 1;
      } else if (code === 0x5d) {
        depth -= 1;
        if (depth === 0) break;
      }
      pos += 1;
    }

    if (depth !== 0) {
      return false;
    }

    if (!silent) {
      const token = state.push("tufte_sidenote", "", 0);
      token.content = src.slice(start + 2, pos).trim();
    }

    state.pos = pos + 1;
    return true;
  });

  md.renderer.rules.tufte_sidenote = (tokens: Token[], index: number, _options: unknown, env: unknown) => {
    const state = env as { __tufteSidenoteId?: number };
    const currentId = (state.__tufteSidenoteId ?? 0) + 1;
    state.__tufteSidenoteId = currentId;

    // The home page shows several posts at once, so the number alone is not unique.
    const sidenoteId = `sn-${hashText(tokens[index].content)}-${currentId}`;
    const content = md.renderInline(tokens[index].content, env);

    return `<label for="${sidenoteId}" class="margin-toggle sidenote-number"></label><input type="checkbox" id="${sidenoteId}" class="margin-toggle" aria-label="Show note ${currentId}"><span class="sidenote">${content}</span>`;
  };
}

export function writingContainerPlugin(md: MarkdownIt): void {
  md.block.ruler.before(
    "fence",
    "writing_container",
    (state: StateBlock, startLine: number, endLine: number, silent: boolean) => {
      const start = state.bMarks[startLine] + state.tShift[startLine];
      const max = state.eMarks[startLine];

      if (start + 3 > max) return false;
      if (state.src.slice(start, start + 3) !== ":::") return false;

      const line = state.src.slice(start, max);
      const match = /^:::\s*writing(?:\s+(.*))?$/.exec(line);
      if (!match) return false;

      if (silent) return true;

      let nextLine = startLine;
      while (true) {
        nextLine += 1;
        if (nextLine >= endLine) return false;

        const lineStart = state.bMarks[nextLine] + state.tShift[nextLine];
        const lineMax = state.eMarks[nextLine];
        const closeLine = state.src.slice(lineStart, lineMax).trim();
        if (closeLine === ":::") break;
      }

      const rawTitle = (match[1] ?? "").trim();
      const title = rawTitle && rawTitle !== "block" ? rawTitle : "";

      const openToken = state.push("writing_container_open", "div", 1);
      openToken.block = true;
      openToken.meta = { title };
      openToken.map = [startLine, nextLine];

      state.md.block.tokenize(state, startLine + 1, nextLine);

      const closeToken = state.push("writing_container_close", "div", -1);
      closeToken.block = true;

      state.line = nextLine + 1;
      return true;
    },
  );

  md.renderer.rules.writing_container_open = (tokens: Token[], index: number) => {
    const title = (tokens[index].meta?.title as string | undefined) ?? "";
    const titleMarkup = title
      ? `<p class="writing-block__title">${md.utils.escapeHtml(title)}</p>`
      : "";
    return `<div class="writing-block">${titleMarkup}`;
  };

  md.renderer.rules.writing_container_close = () => "</div>";
}
