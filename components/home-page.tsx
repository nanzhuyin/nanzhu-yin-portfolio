"use client";

import { useSite } from "./site-provider";
import { t } from "@/lib/i18n";
import { AboutSection } from "./about-section";
import { ContactSection } from "./contact-section";
import { EducationSection } from "./education-section";
import { ExperienceSection } from "./experience-section";
import { FocusSection } from "./focus-section";
import { Header } from "./header";
import { HeroSection } from "./hero-section";
import { PublicationsSection } from "./publications-section";
import { ProjectsSection } from "./projects-section";
import { StackSection } from "./stack-section";
import { SiteFooter } from "./site-footer";

export function HomePage() {
  const { locale } = useSite();
  return (
    <>
      <a className="skip-link" href="#main-content">{t({ zh: "跳至主要内容", en: "Skip to main content", zhHant: "跳至主要內容" }, locale)}</a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <HeroSection />
        <FocusSection />
        <ProjectsSection />
        <PublicationsSection />
        <ExperienceSection />
        <EducationSection />
        <AboutSection />
        <StackSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
