/**
 * Copies text to the clipboard. Tries the Clipboard API, then the older hidden-field way (for
 * older browsers and pages not on https). Resolves true when the text is on the clipboard.
 */
export function copyText(text: string): Promise<boolean> {
  const fallback = () => {
    try {
      const field = document.createElement("textarea");
      field.value = text;
      field.setAttribute("readonly", "");
      field.style.cssText = "position:fixed;top:0;left:0;opacity:0;pointer-events:none";
      document.body.appendChild(field);
      field.select();
      const ok = document.execCommand("copy");
      field.remove();
      return ok;
    } catch {
      return false;
    }
  };
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(text).then(
      () => true,
      () => fallback(),
    );
  }
  return Promise.resolve(typeof document !== "undefined" ? fallback() : false);
}
