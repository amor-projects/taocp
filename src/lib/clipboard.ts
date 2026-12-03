/** Copies text. Uses the async Clipboard API, falling back to a hidden textarea for old/insecure contexts. */
export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fall through to the legacy path
  }
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.cssText = "position:fixed;top:0;left:0;opacity:0;pointer-events:none";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

/**
 * What a copy button should copy: the nearest `[data-copyable]` ancestor's `data-copy` attribute
 * (used for LaTeX source), otherwise the text of its <code> element (used for code blocks).
 */
export function textToCopy(from: Element): string | null {
  const host = from.closest<HTMLElement>("[data-copyable]");
  if (!host) return null;
  if (host.dataset.copy !== undefined) return host.dataset.copy;
  const code = host.querySelector("code");
  return code ? (code.textContent ?? "").replace(/\n$/, "") : null;
}
