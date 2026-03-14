"use client";

import Image from "next/image";
import Link from "next/link";
import ProjectCard from "@/components/project-card";
import { StatsCounter } from "@/components/stats-counter";
import { useTranslations } from "@/i18n/client";

export default function Home() {
  const homeT = useTranslations('home');
  const commonT = useTranslations('common');
  const projectsT = useTranslations('projects');

  return (
    <div className="dmt-10 md:mt-24">
      {/* Hero Section */}
      <section className="section relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10 pointer-events-none"></div>
        <div className="container flex flex-col lg:flex-row items-center gap-12 relative z-10">
          <div className="lg:w-1/2 space-y-4 md:space-y-6">
            <h2 className="text-primary uppercase tracking-wider text-sm md:text-lg font-medium">
              {homeT('greeting')}
            </h2>
            <h1 className="text-3xl md:text-6xl font-bold">{homeT('title')}</h1>
            <p className="text-muted-foreground text-sm md:text-base max-w-lg">
              {homeT('description')}
            </p>
            <Link href="/about" className="btn btn-primary rounded-lg text-xs md:text-sm lg:text-md">
              {commonT('buttons.aboutMe')}
            </Link>
          </div>
          <div className="lg:w-1/2 flex justify-center lg:justify-end">
            <div className="relative w-64 h-64 md:w-96 md:h-96">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 via-primary/10 to-transparent rounded-full blur-2xl"></div>
              <div className="relative w-full h-full">
                <Image
                  src="/hero.jpeg"
                  alt={homeT('heroImageAlt')}
                  width={500}
                  height={500}
                  className="w-full h-full rounded-full object-cover shadow-2xl ring-4 ring-[#dc2626]/30 hover:ring-[#dc2626]/50 transition-all duration-300"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section section-dark relative overflow-hidden mt-10 md:mt-24">
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-transparent pointer-events-none"></div>
        <div className="container relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8">
            <ServiceCard
              title={homeT('skills.aiDriven.title')}
              icon={
                <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
                </svg>
              }
              description={homeT('skills.aiDriven.description')}
            />
            <ServiceCard
              title={homeT('skills.frontendDevelopment.title')}
              icon={
                <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <rect x="2" y="3" width="20" height="14" rx="2" />
                  <line x1="8" y1="21" x2="16" y2="21" />
                  <line x1="12" y1="17" x2="12" y2="21" />
                </svg>
              }
              description={homeT('skills.frontendDevelopment.description')}
            />
            <ServiceCard
              title={homeT('skills.backendDevelopment.title')}
              icon={
                <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />
                </svg>
              }
              description={homeT('skills.backendDevelopment.description')}
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section">
        <div className="container">
          <StatsCounter />
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="section section-dark relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-bl from-transparent via-primary/5 to-transparent pointer-events-none"></div>
        <div className="container relative z-10">
          <div className="flex justify-between items-center mb-20 flex-wrap gap-4">
            <div>
              <h2 className="text-3xl font-bold">{homeT('projects.title')}</h2>
              <p className="text-muted-foreground mt-4 md:mt-2">{projectsT('description')}</p>
            </div>
            <Link href="/projects" className="btn btn-primary rounded-lg text-xs md:text-sm lg:text-md">
              {commonT('buttons.viewAll')}
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            <ProjectCard 
              title={projectsT("portofolio.title")}
              description={projectsT("portofolio.description.short")}
              image={`/projects/portofolio/thumb.png`}
              link="/projects/portofolio"
            />
            <ProjectCard 
              title={projectsT("zenRazor.website.shortTitle")}
              description={projectsT("zenRazor.website.description.short")}
              image={`/projects/zen-razor/website/thumb.svg`}
              link="/projects/zen-razor-website"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-transparent pointer-events-none"></div>
        <div className="container text-center relative z-10">
          <div className="flex flex-col items-center gap-8 max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-4xl font-bold">{projectsT('readyToStart')}!</h2>
            <Link href="/contact" className="btn btn-primary rounded-lg text-xs md:text-sm lg:text-md">
              {commonT('buttons.getInTouch')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function ServiceCard({ title, icon, description, className }: {
  title: string;
  icon: React.ReactNode;
  description: string;
  className?: string;
}) {
  return (
    <div className={`p-1 md:p-5 lg:p-8 transition-all duration-300 lg:hover:scale-105 lg:hover:shadow-2xl lg:hover:shadow-primary/20 lg:hover:bg-red-700 cursor-pointer rounded-lg relative group ${className}`}>
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg pointer-events-none"></div>
      <div className="relative z-10">
        <div className="mb-4">
          {icon}
        </div>
        <h3 className="text-xl font-bold mb-2 text-white">{title}</h3>
        <p className={`text-sm mb-4 text-white`}>{description}</p>
        <Link href="/about" className={`flex items-center text-xs font-medium uppercase text-white hover:text-white/80 transition-colors`}>
          KNOW MORE
          <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
