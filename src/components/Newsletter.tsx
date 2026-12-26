import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import posthog from 'posthog-js';

const endpoint = 'https://assets.mailerlite.com/jsonp/2887544/forms/207878704974530460';
const siteKey = '6Lf1KHQUAAAAAFNKEX1hdSWCS3mRMv4FlFaNslaD';

declare global {
  interface Window {
    ml_webform_success_50368079?: () => void;
    grecaptcha: {
      ready: (callback: () => void) => void;
      render: (container: HTMLElement, options: { sitekey: string; theme: 'dark' }) => number;
    };
  }
}

function loadScript(src: string) {
  return new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.onload = () => resolve();
    script.onerror = () => reject();
    document.head.appendChild(script);
  });
}

// MailerLite watches for newly mounted forms. Load its scripts once across route changes.
let embed: Promise<void> | undefined;

function loadEmbed() {
  if (!embed) {
    embed = Promise.all([
      loadScript('https://groot.mailerlite.com/js/w/webforms.min.js?v6332a7a4d14b62ac7a934a2e54b967a2'),
      loadScript('https://www.google.com/recaptcha/api.js?render=explicit'),
    ]).then(() => undefined);
    void fetch(`${endpoint}/takel`).catch(() => {});
  }
  return embed;
}

export default function Newsletter({ standalone = false }: { standalone?: boolean }) {
  const [params] = useSearchParams();
  const source = standalone ? 'newsletter_page' : 'homepage';
  const fromQr = standalone && params.get('utm_source') === 'qr';
  const Heading = standalone ? 'h1' : 'h2';
  const captcha = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error' | 'success'>('loading');

  useEffect(() => {
    let active = true;
    let submitted = false;
    window.ml_webform_success_50368079 = () => {
      if (!active || submitted) return;
      submitted = true;
      setStatus('success');
      posthog.capture('newsletter_signup_submitted', { source, from_qr: fromQr });
    };

    loadEmbed().then(() => {
      window.grecaptcha.ready(() => {
        if (!active || !captcha.current) return;
        window.grecaptcha.render(captcha.current, { sitekey: siteKey, theme: 'dark' });
        setStatus('ready');
      });
    }).catch(() => {
      if (active) setStatus('error');
    });

    return () => {
      active = false;
      delete window.ml_webform_success_50368079;
    };
  }, [source, fromQr]);

  const buttonStyle = 'min-h-14 rounded-full bg-white px-8 py-4 text-sm font-bold uppercase text-black transition-colors hover:bg-neutral-200 disabled:opacity-60';

  return (
    <section aria-labelledby="newsletter-heading" className="bg-neutral-950 px-4 py-16 text-center sm:px-6 sm:py-24">
      <Heading id="newsletter-heading" className="mb-4 font-display text-4xl font-black tracking-tighter sm:text-5xl">
        STAY IN THE GROOVE
      </Heading>
      <p className="mx-auto mb-8 max-w-xl text-lg text-white/70">
        Be the first to hear about upcoming shows, special events, and all things SLO.
      </p>
      <div id="mlb2-50368079" className="ml-form-embedContainer ml-subscribe-form ml-subscribe-form-50368079 ph-no-capture ph-no-autocapture mx-auto max-w-xl">
        <div className="ml-form-embedWrapper embedForm">
          <div className="ml-form-embedBody ml-form-embedBodyDefault row-form" hidden={status === 'success'}>
            <form className="ml-block-form grid grid-cols-1 gap-4 sm:grid-cols-[1fr_auto]" action={`${endpoint}/subscribe`} data-code="" method="post" target="_blank">
              <div className="ml-form-formContent min-w-0">
                <div className="ml-form-fieldRow ml-last-item">
                  <div className="ml-field-group ml-field-email ml-validate-email ml-validate-required group">
                    <input
                      type="email"
                      name="fields[email]"
                      aria-label="Email address"
                      autoComplete="email"
                      placeholder="Email address"
                      required
                      className="form-control h-14 w-full rounded-full border border-white/30 bg-white/5 px-6 text-base placeholder:text-white/50 focus:border-white focus:outline-none aria-invalid:border-red-400"
                    />
                    <p className="ml-field-error-message text-sm text-red-300" role="alert" />
                    <p className="hidden pt-2 text-sm text-red-300 group-[.ml-error]:block" role="alert">
                      Please check your email address.
                    </p>
                  </div>
                </div>
              </div>
              <div className="ml-form-recaptcha ml-validate-required group order-last mx-auto w-[304px] max-w-full sm:col-span-2">
                <div className="h-[78px] overflow-clip group-[.ml-error]:ring-2 group-[.ml-error]:ring-red-400">
                  <div ref={captcha} className="g-recaptcha origin-top-left max-[339px]:scale-80" data-sitekey={siteKey} />
                </div>
                <p className="hidden pt-2 text-sm text-red-300 group-[.ml-error]:block" role="alert">
                  Please complete the CAPTCHA.
                </p>
              </div>
              <input type="hidden" name="ml-submit" value="1" />
              <input type="hidden" name="anticsrf" value="true" />
              <div className="ml-form-embedSubmit">
                <button type="submit" className={`primary w-full ${buttonStyle}`} disabled={status !== 'ready'}>
                  Subscribe
                </button>
                <button type="button" disabled className={`loading w-full ${buttonStyle}`} style={{ display: 'none' }}>
                  Subscribing…
                </button>
              </div>
              <p role="alert" className="ml-server-error text-sm text-red-300 sm:col-span-2" style={{ display: 'none' }} />
            </form>
            {status === 'error' && <p role="alert" className="mt-4 text-red-300">The signup form couldn’t load. Please refresh and try again.</p>}
          </div>
          <div className="ml-form-successBody row-success" role="status">
            {status === 'success' && (
              <div className="ml-form-successContent">
                <h3 className="mb-2 text-2xl font-bold">Thank you!</h3>
                <p>You have successfully joined our subscriber list.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
