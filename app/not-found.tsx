"use client";

import { Header } from "@/components/header";
import { useSite } from "@/components/site-provider";
import { Icon } from "@/components/icon";
import { KnowledgeBackground } from "@/components/knowledge-background";
import { withBasePath } from "@/lib/paths";
import { t } from "@/lib/i18n";

export default function NotFound() {
  const { locale } = useSite();
  return (
    <>
      <Header standalone />
      <main className="shell grid min-h-[100svh] place-items-center pb-14 pt-24 text-center">
        <section className="w-full">
          <div className="relative mx-auto w-full max-w-[460px]">
            <KnowledgeBackground />
            <p className="display absolute inset-0 grid place-items-center text-[clamp(100px,22vw,175px)] text-[rgb(var(--accent))]">404</p>
          </div>
          <h1 className="display text-4xl md:text-5xl">{t({zh:"找不到这个页面",en:"Page not found",zhHant:"找不到這個頁面"},locale)}</h1>
          <a className="button-primary mt-9" href={withBasePath("/")}>
            {t({zh:"返回首页",en:"Return home",zhHant:"返回首頁"},locale)} <Icon name="next" />
          </a>
        </section>
      </main>
    </>
  );
}
