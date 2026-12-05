import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  UserCheck,
} from 'lucide-react';
import { SITE_CONTACT } from '../data/legalPagesData';
import { ThemePreference } from '../hooks/useTheme';
import { ThemeSelector } from './ThemeSelector';
import { TulunaduFlagIcon } from './TulunaduFlagIcon';
import { VcplBrandLogo } from './VcplBrandLogo';
import { WhatsAppIcon } from './WhatsAppIcon';

export const LIVE_VCPL_URL = 'https://vcpltools.vercel.app/';

interface ComingSoonPageProps {
  redirectedFromPath?: string | null;
  themePreference: ThemePreference;
  onChangeTheme: (next: ThemePreference) => void;
}

const IST_DATE_FORMATTER = new Intl.DateTimeFormat('en-IN', {
  timeZone: 'Asia/Kolkata',
  weekday: 'short',
  day: '2-digit',
  month: 'short',
  year: 'numeric',
});

const IST_TIME_FORMATTER = new Intl.DateTimeFormat('en-IN', {
  timeZone: 'Asia/Kolkata',
  hour: '2-digit',
  minute: '2-digit',
  hour12: true,
});

function formatIstStamp(date: Date) {
  return {
    date: IST_DATE_FORMATTER.format(date),
    time: IST_TIME_FORMATTER.format(date).toUpperCase(),
  };
}

interface OwnerContact {
  id: string;
  name: string;
  role: string;
  email: string;
}

const OWNER_CONTACTS: OwnerContact[] = [
  {
    id: 'owner-arjun',
    name: SITE_CONTACT.developer,
    role: 'Owner · Designer & Lead Developer',
    email: SITE_CONTACT.developerEmail,
  },
  {
    id: 'owner-kaushik',
    name: SITE_CONTACT.ideation,
    role: 'Co-Creator · Product Architecture & Strategy',
    email: SITE_CONTACT.ideationEmail,
  },
];

export function ComingSoonPage({
  redirectedFromPath = null,
  themePreference,
  onChangeTheme,
}: ComingSoonPageProps) {
  const [istStamp, setIstStamp] = useState(() => formatIstStamp(new Date()));
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIstStamp(formatIstStamp(new Date()));
    }, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  const handleCopyEmail = async (email: string) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const helper = document.createElement('textarea');
        helper.value = email;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
      }
      setCopiedEmail(email);
      window.setTimeout(() => {
        setCopiedEmail((prev) => (prev === email ? null : prev));
      }, 2200);
    } catch {
      // Clipboard blocked in restricted frame; mailto link remains directly clickable
    }
  };

  const handleDirectRedirect = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.location.assign(LIVE_VCPL_URL);
  };

  const combinedMailtoHref = `mailto:${encodeURIComponent(
    SITE_CONTACT.developerEmail
  )}?cc=${encodeURIComponent(
    SITE_CONTACT.ideationEmail
  )}&subject=${encodeURIComponent('VCPL Tools Inquiry')}`;

  return (
    <div className="min-h-screen flex flex-col bg-[#FEF2C8] dark:bg-[#0B1120] text-[#2F3E4E] dark:text-slate-100">
      {/* Top VCPL Tricolor Hairline Accent */}
      <div
        className="w-full h-1.5 bg-gradient-to-r from-[#7D0B0B] via-[#F9C80E] to-[#12805C] shrink-0"
        aria-hidden="true"
      />

      {/* Minimal Brand & Theme Header */}
      <header className="w-full bg-[#FFFDF5]/95 dark:bg-[#0F172A]/95 border-b-[1.5px] border-[#2F3E4E] dark:border-slate-700/90">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <a
            href="/coming-soon"
            aria-label="VCPL Tools Coming Soon"
            className="inline-flex items-center shrink-0 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F3E4E] dark:focus-visible:ring-[#F9C80E]"
          >
            <VcplBrandLogo variant="header" />
          </a>

          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <div
              className="hidden sm:flex items-center gap-1.5 font-mono text-xs tabular-nums text-[#475569] dark:text-slate-300"
              aria-label="Indian Standard Time"
            >
              <Clock
                className="w-3.5 h-3.5 text-[#12805C] dark:text-[#F9C80E] shrink-0"
                aria-hidden="true"
              />
              <span className="font-semibold text-[#2F3E4E] dark:text-slate-100">
                {istStamp.date}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-bold text-[#12805C] dark:text-[#F9C80E]">
                {istStamp.time} IST
              </span>
            </div>

            <ThemeSelector
              preference={themePreference}
              onChange={onChangeTheme}
              size="header"
            />
          </div>
        </div>
      </header>

      {/* Main Focal Canvas */}
      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        <div className="w-full max-w-[1200px] grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Primary Announcement & Live Redirect Card */}
          <section
            aria-labelledby="coming-soon-heading"
            className="lg:col-span-7 bg-[#FFFDF5] dark:bg-[#131C2E] border-[1.5px] border-[#2F3E4E] dark:border-slate-700 rounded-2xl shadow-[0_6px_0_#2F3E4E] dark:shadow-[0_6px_0_#020617] p-6 sm:p-9 flex flex-col justify-between gap-7"
          >
            <div className="space-y-5">
              {/* Unboxed Editorial Eyebrow */}
              <p className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[#7D0B0B] dark:text-[#F9C80E]">
                VCPL TOOLS · COMING SOON NOTICE
              </p>

              <div className="space-y-3">
                <h1
                  id="coming-soon-heading"
                  className="font-display font-extrabold tracking-tight text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.12] text-[#2F3E4E] dark:text-[#FFFDF5]"
                >
                  This Workspace Is Coming Soon —{' '}
                  <span className="text-[#12805C] dark:text-[#F9C80E]">
                    We Are Live Right Here!
                  </span>
                </h1>

                <p className="text-sm sm:text-base leading-relaxed text-[#475569] dark:text-slate-300 max-w-2xl">
                  All pages on this address are currently paused and redirected here
                  while we prepare the next release. Meanwhile, the complete{' '}
                  <strong className="font-semibold text-[#2F3E4E] dark:text-white">
                    VCPL Tools
                  </strong>{' '}
                  platform — Banking Deposit Slips, Form 26AS &amp; GSTR-2B
                  Reconcilers, PDF Suite, Image Studio, and daily utilities — is
                  live and ready to use on our active portal.
                </p>
              </div>

              {/* Redirect Confirmation Notice when navigated from any other route */}
              {redirectedFromPath &&
                redirectedFromPath !== '/' &&
                redirectedFromPath !== '/coming-soon' && (
                  <div
                    role="status"
                    className="rounded-xl bg-[#FEF2C8]/85 dark:bg-[#0D1526] border-[1.5px] border-[#2F3E4E]/25 dark:border-slate-700 px-4 py-3 text-xs sm:text-[13px] flex flex-wrap items-center gap-2 text-[#2F3E4E] dark:text-slate-200"
                  >
                    <span className="font-semibold text-[#475569] dark:text-slate-400">
                      Route redirected:
                    </span>
                    <code className="font-mono font-bold text-[#7D0B0B] dark:text-[#F9C80E] break-all">
                      {redirectedFromPath}
                    </code>
                    <ArrowRight
                      className="w-3.5 h-3.5 text-[#12805C] dark:text-emerald-400 shrink-0"
                      aria-hidden="true"
                    />
                    <code className="font-mono font-bold text-[#12805C] dark:text-emerald-400">
                      /coming-soon
                    </code>
                  </div>
                )}
            </div>

            {/* Live Site Redirect Callout Box */}
            <div className="rounded-2xl bg-[#CEE5DC]/55 dark:bg-[#0D1526] border-[1.5px] border-[#2F3E4E] dark:border-slate-600 p-5 sm:p-6 space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#12805C] dark:text-emerald-400">
                  <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Active Production Platform</span>
                </div>
                <h2 className="font-display font-extrabold text-lg sm:text-xl text-[#2F3E4E] dark:text-[#FFFDF5]">
                  We are live here — check our working tools now
                </h2>
                <a
                  href={LIVE_VCPL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs sm:text-sm font-bold text-[#12805C] dark:text-emerald-300 hover:underline underline-offset-4 break-all"
                >
                  <span>{LIVE_VCPL_URL}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={LIVE_VCPL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#F9C80E] hover:bg-[#FFE1B3] text-[#2F3E4E] font-display font-extrabold text-sm border-[1.5px] border-[#2F3E4E] shadow-[0_4px_0_#2F3E4E] hover:-translate-y-0.5 active:translate-y-0.5 transition-all whitespace-nowrap shrink-0"
                >
                  <span>Check Live Platform</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={LIVE_VCPL_URL}
                  data-external-redirect="true"
                  onClick={handleDirectRedirect}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#2F3E4E] dark:bg-slate-800 hover:bg-[#1E293B] dark:hover:bg-slate-700 text-[#FFFDF5] font-display font-bold text-sm border-[1.5px] border-[#2F3E4E] dark:border-slate-600 shadow-[0_4px_0_#18222C] dark:shadow-[0_4px_0_#020617] hover:-translate-y-0.5 active:translate-y-0.5 transition-all whitespace-nowrap shrink-0"
                >
                  <span>Redirect Now</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>

          {/* Right Column: Owner Name, Linked Emails & Direct Contact */}
          <aside
            aria-labelledby="owner-contact-heading"
            className="lg:col-span-5 bg-[#FFFDF5] dark:bg-[#131C2E] border-[1.5px] border-[#2F3E4E] dark:border-slate-700 rounded-2xl shadow-[0_6px_0_#2F3E4E] dark:shadow-[0_6px_0_#020617] p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div className="space-y-5">
              <div className="space-y-1.5">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#12805C] dark:text-emerald-400">
                  OWNER &amp; DIRECT CONTACT
                </p>
                <h2
                  id="owner-contact-heading"
                  className="font-display font-extrabold text-xl sm:text-2xl text-[#2F3E4E] dark:text-[#FFFDF5]"
                >
                  Reach the VCPL Tools Team
                </h2>
                <p className="text-xs sm:text-sm leading-relaxed text-[#475569] dark:text-slate-300">
                  For tool access, business inquiries, or support, contact the
                  owners directly via linked email or WhatsApp.
                </p>
              </div>

              {/* Linked Owner Cards */}
              <div className="space-y-3">
                {OWNER_CONTACTS.map((owner) => {
                  const isCopied = copiedEmail === owner.email;
                  return (
                    <div
                      key={owner.id}
                      className="rounded-xl bg-[#FAF5E4]/80 dark:bg-[#0D1526] border-[1.5px] border-[#2F3E4E]/25 dark:border-slate-700 p-4 space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <UserCheck
                              className="w-4 h-4 text-[#12805C] dark:text-[#F9C80E] shrink-0"
                              aria-hidden="true"
                            />
                            <h3 className="font-display font-extrabold text-base text-[#2F3E4E] dark:text-[#FFFDF5] truncate">
                              {owner.name}
                            </h3>
                          </div>
                          <p className="text-xs text-[#475569] dark:text-slate-400 mt-0.5">
                            {owner.role}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-1 border-t border-[#2F3E4E]/10 dark:border-slate-800">
                        <a
                          href={`mailto:${owner.email}`}
                          className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#12805C] dark:text-emerald-300 hover:text-[#2F3E4E] dark:hover:text-[#F9C80E] hover:underline underline-offset-4 break-all min-w-0"
                        >
                          <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span className="truncate">{owner.email}</span>
                        </a>

                        <button
                          type="button"
                          onClick={() => void handleCopyEmail(owner.email)}
                          aria-label={`Copy email address ${owner.email}`}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#FFFDF5] dark:bg-slate-800 hover:bg-[#FEF2C8] dark:hover:bg-slate-700 border border-[#2F3E4E]/25 dark:border-slate-600 text-[11px] font-semibold text-[#2F3E4E] dark:text-slate-200 transition-colors cursor-pointer shrink-0 whitespace-nowrap"
                        >
                          {isCopied ? (
                            <>
                              <Check
                                className="w-3 h-3 text-[#12805C] dark:text-emerald-400 shrink-0"
                                aria-hidden="true"
                              />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3 shrink-0" aria-hidden="true" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Direct WhatsApp + Location + Mail All Action */}
            <div className="space-y-3 pt-2 border-t border-[#2F3E4E]/15 dark:border-slate-800">
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#475569] dark:text-slate-300">
                <a
                  href={SITE_CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono font-semibold text-[#2F3E4E] dark:text-slate-100 hover:text-[#12805C] dark:hover:text-[#F9C80E] hover:underline underline-offset-4"
                >
                  <WhatsAppIcon variant="branded" className="w-4 h-4 shrink-0" />
                  <span>{SITE_CONTACT.whatsappDisplay}</span>
                </a>

                <span className="inline-flex items-center gap-1.5 text-[#475569] dark:text-slate-400">
                  <MapPin
                    className="w-3.5 h-3.5 text-[#C85A32] dark:text-amber-400 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{SITE_CONTACT.location}</span>
                </span>
              </div>

              <a
                href={combinedMailtoHref}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#FFFDF5] dark:bg-slate-800 hover:bg-[#FEF2C8] dark:hover:bg-slate-700 text-[#2F3E4E] dark:text-[#FFFDF5] font-display font-bold text-sm border-[1.5px] border-[#2F3E4E] dark:border-slate-600 shadow-[0_3px_0_#2F3E4E] dark:shadow-[0_3px_0_#020617] transition-all whitespace-nowrap shrink-0"
              >
                <Mail className="w-4 h-4 text-[#12805C] dark:text-[#F9C80E] shrink-0" aria-hidden="true" />
                <span>Send Email to Owners</span>
              </a>
            </div>
          </aside>
        </div>
      </main>

      {/* Quiet Compact Footer */}
      <footer className="w-full bg-[#F5EFE0] dark:bg-[#070B14] border-t border-[#2F3E4E]/15 dark:border-slate-800 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#475569] dark:text-slate-400 text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1">
            <span className="font-semibold text-[#2F3E4E] dark:text-slate-200">
              © {new Date().getFullYear()} {SITE_CONTACT.brand}
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5">
              <span>Built in Mangalore, India</span>
              <TulunaduFlagIcon showMast size="md" className="-translate-y-[1px]" />
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1">
            <span>All pages currently redirect to Coming Soon</span>
            <span aria-hidden="true">·</span>
            <a
              href={LIVE_VCPL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono font-semibold text-[#12805C] dark:text-[#F9C80E] hover:underline underline-offset-4"
            >
              vcpltools.vercel.app
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
