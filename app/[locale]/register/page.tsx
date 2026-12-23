import { notFound } from "next/navigation";
import { RegisterForm } from "@/components/RegisterForm";
import { isLocale, t } from "@/lib/i18n";
import { pageMetadata } from "@/lib/meta";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, "/register");
}

export default async function RegisterPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const c = t(locale);
  const backendReady = Boolean(process.env.REGISTRATION_BACKEND_URL?.trim());
  return (
    <main className="mx-auto max-w-xl px-5 py-16">
      <h1 className="text-4xl font-semibold">{c.formTitle}</h1>
      {!backendReady ? (
        <p className="mt-6 border border-samurai/40 bg-samurai/10 px-4 py-4" data-placeholder="registration">
          {c.registerPlaceholder}
        </p>
      ) : null}
      <div className="mt-8">
        <RegisterForm locale={locale} />
      </div>
    </main>
  );
}
