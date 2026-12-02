import { useEffect, useImperativeHandle, useRef, forwardRef } from 'react';

/**
 * Cloudflare Turnstile check for the report form. It runs unseen for most
 * visitors and only shows a checkbox when Cloudflare wants an interaction.
 * Rendered only when VITE_TURNSTILE_SITE_KEY is set; the edge function
 * verifies the token it produces (see TURNSTILE_SECRET_KEY there).
 */

interface TurnstileApi {
  render(container: HTMLElement, options: Record<string, unknown>): string;
  reset(id: string): void;
  remove(id: string): void;
}
declare global { interface Window { turnstile?: TurnstileApi } }

export const TURNSTILE_SITE_KEY = (import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined)?.trim() || '';
const SCRIPT = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
let loading: Promise<void> | null = null;

function loadScript(): Promise<void> {
  if (window.turnstile) return Promise.resolve();
  loading ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = SCRIPT; script.async = true; script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => { loading = null; reject(new Error('Turnstile failed to load')); };
    document.head.appendChild(script);
  });
  return loading;
}

export interface TurnstileHandle { reset(): void }

/** Calls onToken with a fresh token, and with '' when it expires, errors or is reset. Tokens are single-use. */
const TurnstileWidget = forwardRef<TurnstileHandle, { onToken: (token: string) => void }>(function TurnstileWidget({ onToken }, ref) {
  const container = useRef<HTMLDivElement>(null);
  const widget = useRef<string | null>(null);
  const report = useRef(onToken);
  report.current = onToken;
  useImperativeHandle(ref, () => ({ reset() { report.current(''); if (widget.current && window.turnstile) window.turnstile.reset(widget.current); } }), []);
  useEffect(() => {
    let cancelled = false;
    loadScript().then(() => {
      if (cancelled || !container.current || !window.turnstile) return;
      widget.current = window.turnstile.render(container.current, {
        sitekey: TURNSTILE_SITE_KEY, action: 'visibility_report', appearance: 'interaction-only',
        callback: (token: string) => report.current(token),
        'expired-callback': () => report.current(''),
        'error-callback': () => report.current(''),
      });
    }).catch(() => report.current(''));
    return () => { cancelled = true; if (widget.current && window.turnstile) window.turnstile.remove(widget.current); widget.current = null; };
  }, []);
  return <div ref={container} />;
});

export default TurnstileWidget;
