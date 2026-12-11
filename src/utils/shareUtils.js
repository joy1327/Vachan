/**
 * Shared clipboard and Web Share API helpers for Vachan.
 * Ensures share and copy actions always degrade gracefully to clipboard
 * (including a legacy textarea fallback) instead of failing silently.
 */

export async function copyToClipboard(text) {
  if (!text) return false;

  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy textarea fallback
    }
  }

  if (typeof document === 'undefined') return false;

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.top = '-9999px';
  textarea.style.left = '-9999px';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);

  try {
    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(0, textarea.value.length);
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    document.body.removeChild(textarea);
  }
}

/**
 * Attempts native Web Share API, falling back to copying `text` to clipboard
 * whenever native share is unsupported or rejects with a non-abort error.
 * Returns: 'shared' | 'copied' | 'cancelled' | 'failed'
 */
export async function shareContent({ title, text, url }) {
  const payload = { title, text, url };
  const canUseNativeShare =
    typeof navigator !== 'undefined' &&
    typeof navigator.share === 'function' &&
    (typeof navigator.canShare !== 'function' || navigator.canShare(payload));

  if (canUseNativeShare) {
    try {
      await navigator.share(payload);
      return 'shared';
    } catch (err) {
      if (err?.name === 'AbortError') {
        return 'cancelled';
      }
      // Fall through to clipboard fallback when native share fails
    }
  }

  const copied = await copyToClipboard(text || url || title || '');
  return copied ? 'copied' : 'failed';
}

/**
 * Builds a WhatsApp share URL (`https://wa.me/?text=...`) for direct one-click sharing.
 */
export function getWhatsAppShareUrl(text) {
  return `https://wa.me/?text=${encodeURIComponent(text || '')}`;
}
