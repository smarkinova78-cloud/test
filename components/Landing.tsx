import Link from "next/link";
import { ArrowRight, CalendarDays, Percent, Wallet } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/lib/config";
import type { Locale } from "@/lib/i18n";
import { t } from "@/lib/i18n";

export function Landing({ locale }: { locale: Locale }) {
  const c = t(locale);
  const partnerHref = siteConfig.registerUrl || `/${locale}/register`;
  const managerHref = siteConfig.telegram || `/${locale}/contact`;

  return (
    <main>
      <section className="pattern border-b border-white/10">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-[1.3fr_0.7fr] lg:py-28">
          <div>
            <p className="text-xs font-semibold tracking-[0.24em] text-samurai">{c.heroKicker}</p>
            <h1 className="mt-6 whitespace-pre-line text-5xl font-semibold leading-[0.95] tracking-tight md:text-7xl">
              {c.heroTitle}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-steel">{c.heroLead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={partnerHref} className="inline-flex items-center gap-2 bg-samurai px-5 py-3 font-semibold">
                {c.ctaPartner}
                <ArrowRight size={16} />
              </a>
              <a href={managerHref} className="border border-white/20 px-5 py-3 font-semibold">
                {c.ctaManager}
              </a>
            </div>
          </div>
          <aside className="border border-white/10 bg-white/[0.03] p-6">
            <p className="text-xs tracking-[0.2em] text-steel">USDT</p>
            <p className="mt-4 text-4xl font-semibold">60–80%</p>
            <p className="mt-2 text-steel">Revenue Share</p>
            <div className="mt-8 grid grid-cols-7 gap-1">
              {c.days.map((day) => (
                <div key={day} className="border border-samurai/40 bg-samurai/10 py-2 text-center text-xs">
                  {day}
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-3 px-5 py-12 sm:grid-cols-2 lg:grid-cols-3">
        {c.figures.map(([value, label]) => (
          <Reveal key={label}>
            <article className="border border-white/10 p-5">
              <p className="text-3xl font-semibold">{value}</p>
              <p className="mt-2 text-sm text-steel">{label}</p>
            </article>
          </Reveal>
        ))}
      </section>

      <section id="benefits" className="border-y border-white/10">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <Reveal>
            <h2 className="max-w-2xl text-4xl font-semibold tracking-tight">{c.benefitsTitle}</h2>
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {c.benefits.map(([title, text]) => (
              <Reveal key={title}>
                <article className="h-full border border-white/10 p-6">
                  <h3 className="text-xl font-semibold">{title}</h3>
                  <p className="mt-3 leading-7 text-steel">{text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="payouts" className="mx-auto max-w-6xl px-5 py-20">
        <Reveal>
          <h2 className="text-4xl font-semibold tracking-tight">{c.payoutsTitle}</h2>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-steel">{c.payoutsLead}</p>
          <ul className="mt-6 space-y-2 text-paper">
            {c.payoutsFacts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </Reveal>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {c.days.map((day) => (
            <div key={day} className="border border-white/10 p-4 text-center">
              <CalendarDays className="mx-auto text-samurai" size={18} />
              <p className="mt-3 font-semibold">{day}</p>
              <p className="mt-1 text-xs uppercase tracking-widest text-samurai">{c.payoutDay}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="referral" className="border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <Reveal>
            <Percent className="text-samurai" />
            <h2 className="mt-4 text-4xl font-semibold tracking-tight">{c.referralTitle}</h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-steel">{c.referralLead}</p>
            <Link href={`/${locale}/register`} className="mt-8 inline-flex items-center gap-2 border border-white/20 px-5 py-3 font-semibold">
              {c.referralCta}
              <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <Reveal>
          <h2 className="text-4xl font-semibold tracking-tight">{c.geoTitle}</h2>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-steel">{c.geoLead}</p>
          <p className="mt-4 text-paper">{c.geoNote}</p>
          <a href={managerHref} className="mt-8 inline-flex bg-samurai px-5 py-3 font-semibold">
            {c.geoCta}
          </a>
        </Reveal>
      </section>

      <section className="border-y border-white/10">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="text-4xl font-semibold tracking-tight">{c.howTitle}</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {c.steps.map(([title, text]) => (
              <article key={title} className="border border-white/10 p-6">
                <Wallet className="text-samurai" size={18} />
                <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                <p className="mt-3 text-steel">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-4xl font-semibold tracking-tight">{c.faqTitle}</h2>
        <div className="mt-8 divide-y divide-white/10 border border-white/10">
          {c.faq.map(([question, answer]) => (
            <details key={question} className="px-5 py-4">
              <summary className="cursor-pointer font-semibold">{question}</summary>
              <p className="mt-3 leading-7 text-steel">{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-5 py-20 text-center">
          <p className="text-sm tracking-[0.28em] text-samurai">{c.finalTitle}</p>
          <h2 className="mt-4 text-4xl font-semibold md:text-6xl">{c.finalLead}</h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={partnerHref} className="bg-samurai px-5 py-3 font-semibold">
              {c.ctaPartner}
            </a>
            <a href={managerHref} className="border border-white/20 px-5 py-3 font-semibold">
              {c.ctaManager}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
