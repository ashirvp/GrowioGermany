import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';
import { TrendingUp, Zap, Award, Eye } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Card3DTilt } from './Card3DTilt';

export interface PortfolioItem {
  id: string;
  title: string;
  client: string;
  category: 'web' | 'marketing' | 'invitations' | 'branding';
  categoryLabel: string;
  metric: string;
  metricLabel: string;
  image: string;
  summary: string;
  fullDetails: {
    challenge: string;
    solution: string;
    results: string[];
    techStack: string[];
  };
}

export interface RawPortfolioItem {
  id: string;
  title: { en: string; de: string };
  client: string;
  category: 'web' | 'marketing' | 'invitations' | 'branding';
  categoryLabel: { en: string; de: string };
  metric: string;
  metricLabel: { en: string; de: string };
  image: string;
  summary: { en: string; de: string };
  fullDetails: {
    challenge: { en: string; de: string };
    solution: { en: string; de: string };
    results: { en: string[]; de: string[] };
    techStack: string[];
  };
}

export const rawPortfolioData: RawPortfolioItem[] = [
  {
    id: 'lumina-saas',
    title: {
      en: 'Lumina Cloud AI — Next-Gen Platform Launch',
      de: 'Lumina Cloud AI — Next-Gen Plattform-Launch',
    },
    client: 'Lumina Technologies Inc.',
    category: 'web',
    categoryLabel: {
      en: 'Website Design & Dev',
      de: 'Webdesign & Entwicklung',
    },
    metric: '+340%',
    metricLabel: {
      en: 'Qualified Lead Conversions',
      de: 'Qualifizierte Lead-Konvertierungen',
    },
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=70',
    summary: {
      en: 'A futuristic 3D interactive product site featuring WebGL animations and instant demo booking.',
      de: 'Eine futuristische interaktive 3D-Produkt-Website mit WebGL-Animationen und Sofort-Demo-Buchung.',
    },
    fullDetails: {
      challenge: {
        en: 'Lumina was struggling with a slow legacy website that failed to convey their complex AI capabilities.',
        de: 'Lumina kämpfte mit einer langsamen Legacy-Website, die ihre komplexen KI-Funktionen nicht angemessen vermitteln konnte.',
      },
      solution: {
        en: 'We engineered a high-velocity React & Framer Motion web app with custom 3D model viewers and clear funnel CTAs.',
        de: 'Wir haben eine schnelle React & Framer Motion Web-App mit 3D-Modell-Viewern und klaren Funnel-CTAs entwickelt.',
      },
      results: {
        en: [
          '340% increase in trial signups within 30 days',
          'Average page load time reduced from 4.2s to 0.4s',
          'Featured on Awwwards & SiteOfTheDay',
        ],
        de: [
          '340% Steigerung der Testversion-Anmeldungen innerhalb von 30 Tagen',
          'Durchschnittliche Ladezeit von 4,2s auf 0,4s reduziert',
          'Ausgezeichnet auf Awwwards & SiteOfTheDay',
        ],
      },
      techStack: ['React', 'Three.js', 'Tailwind CSS', 'Framer Motion', 'Vercel'],
    },
  },
  {
    id: 'vance-wedding',
    title: {
      en: 'Vance & Sterling Royal Wedding Digital Card',
      de: 'Vance & Sterling Digitale Einladungskarte',
    },
    client: 'Private Luxury Event',
    category: 'invitations',
    categoryLabel: {
      en: 'Digital Event Invitations',
      de: 'Digitale Event-Einladungen',
    },
    metric: '98.6%',
    metricLabel: {
      en: 'Instant Online RSVP Rate',
      de: 'Sofortige Online-Zusage-Quote',
    },
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=70',
    summary: {
      en: 'Bespoke royal wedding digital invitation web app with live RSVP, orchestral music, and venue GPS map.',
      de: 'Exklusive digitale Einladung mit Live-RSVP, Orchestermusik und GPS-Kartennavigation.',
    },
    fullDetails: {
      challenge: {
        en: 'The couple wanted an eco-friendly luxury alternative to paper invites that could manage 400 VIP guests effortlessly.',
        de: 'Das Paar wünschte sich eine umweltfreundliche Luxus-Alternative zu Papiereinladungen für 400 VIP-Gäste.',
      },
      solution: {
        en: 'Growio designed an interactive 3D web card with custom background music, dietary selection, and auto calendar sync.',
        de: 'Growio entwickelte eine interaktive 3D-Webkarte mit Musik, Menüauswahl und automatischer Kalendersynchronisation.',
      },
      results: {
        en: [
          '98.6% RSVP response rate within 48 hours',
          'Zero lost paper RSVPs, full automated guest list export',
          'Over 12,000 photo gallery views by guests post-event',
        ],
        de: [
          '98,6% Rückmeldungsquote innerhalb von 48 Stunden',
          'Keine verlorenen Rückmeldungen, automatischer Gästelisten-Export',
          'Über 12.000 Fotogalerie-Aufrufe nach dem Event',
        ],
      },
      techStack: ['React', 'Web Audio API', 'Google Maps API', 'CSS 3D', 'Supabase'],
    },
  },
  {
    id: 'hyper-fitness',
    title: {
      en: 'HyperFit Performance Ad Scale Campaign',
      de: 'HyperFit Performance Ad Skalierungs-Kampagne',
    },
    client: 'HyperFit Apparel & Tech',
    category: 'marketing',
    categoryLabel: {
      en: 'Digital Marketing & SEO',
      de: 'Digitales Marketing & SEO',
    },
    metric: '€4.2M',
    metricLabel: {
      en: 'Ad Revenue Driven (7.8x ROAS)',
      de: 'Umsatz durch Werbeanzeigen (7,8x ROAS)',
    },
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=70',
    summary: {
      en: 'Omnichannel Meta & TikTok paid acquisition engine paired with influencer growth loops.',
      de: 'Omnichannel Meta & TikTok Performance-Kampagnen kombiniert mit Influencer-Wachstumsschleifen.',
    },
    fullDetails: {
      challenge: {
        en: 'HyperFit faced stagnating return on ad spend (ROAS) and needed a fresh viral campaign framework.',
        de: 'HyperFit hatte mit stagnierendem ROAS zu kämpfen und benötigte ein frisches, virales Kampagnen-Framework.',
      },
      solution: {
        en: 'Deployed high-velocity video ad creative testing and hyper-targeted custom audience funnels.',
        de: 'Einsatz von schnellen Video-Ad Creatives und hochpräzise zielgerichteten Custom-Audience Funnels.',
      },
      results: {
        en: [
          '7.8x average return on ad spend across Meta & TikTok',
          '€4.2M gross revenue generated in Q4',
          'Organic brand search volume increased by 210%',
        ],
        de: [
          '7,8x durchschnittlicher ROAS auf Meta & TikTok',
          '€4,2 Mio. Bruttoumsatz im 4. Quartal generiert',
          'Organisches Marken-Suchvolumen um 210% gestiegen',
        ],
      },
      techStack: ['Meta Ads Manager', 'TikTok Ads API', 'Klaviyo', 'Shopify Plus', 'Google Analytics 4'],
    },
  },
  {
    id: 'cyber-summit',
    title: {
      en: 'Growio Cyber Summit VIP Web Experience',
      de: 'Growio Cyber Summit VIP Web-Erlebnis',
    },
    client: 'Global Tech Network',
    category: 'invitations',
    categoryLabel: {
      en: 'Digital Event Invitations',
      de: 'Digitale Event-Einladungen',
    },
    metric: '2,500+',
    metricLabel: {
      en: 'Executive VIP Attendees',
      de: 'Führungskräfte & VIP-Teilnehmer',
    },
    image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=600&q=70',
    summary: {
      en: 'High-tech conference digital pass web app with live speaker schedule, QR code entry, and networking chat.',
      de: 'High-Tech Konferenz-Pass Web-App mit Live-Speaker-Zeitplan, QR-Code-Einlass und Networking-Chat.',
    },
    fullDetails: {
      challenge: {
        en: 'Organizers needed a seamless mobile-first VIP invitation and badge portal for international tech executives.',
        de: 'Die Veranstalter benötigten ein nahtloses Mobile-First VIP-Einladungsportal für internationale Tech-Manager.',
      },
      solution: {
        en: 'Created a dark-mode cyber web card with dynamic countdown, schedule bookmarking, and instant wallet pass export.',
        de: 'Erstellung einer Dark-Mode Cyber Web-Karte mit Live-Countdown, Zeitplan-Speicherung und Wallet-Pass-Export.',
      },
      results: {
        en: [
          '100% digital check-in rate at entrance',
          'Over 2,500 VIP attendees onboarded cleanly',
        ],
        de: [
          '100% digitale Check-in-Quote am Eingang',
          'Über 2.500 VIP-Teilnehmer reibungslos betreut',
        ],
      },
      techStack: ['React', 'QR Code Engine', 'Framer Motion', 'Vercel'],
    },
  },
  {
    id: 'solaris-brand',
    title: {
      en: 'Solaris Energy Rebrand & Web Platform',
      de: 'Solaris Energy Rebranding & Web-Plattform',
    },
    client: 'Solaris Renewable Inc.',
    category: 'branding',
    categoryLabel: {
      en: 'Branding & Web Dev',
      de: 'Branding & Web-Entwicklung',
    },
    metric: '12.4K',
    metricLabel: {
      en: 'Monthly Inbound B2B Leads',
      de: 'Monatliche Inbound B2B Leads',
    },
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    summary: {
      en: 'Full corporate rebrand, typography design system, and multi-region web platform build.',
      de: 'Vollständiges Marken-Rebranding, Typografie-Designsystem und internationale Web-Plattform.',
    },
    fullDetails: {
      challenge: {
        en: 'Solaris needed to position themselves as a modern clean-energy market leader.',
        de: 'Solaris musste sich als moderner Marktführer im Bereich sauberer Energien positionieren.',
      },
      solution: {
        en: 'We refreshed their entire visual identity with bold neon accents and launched a multi-language marketing platform.',
        de: 'Wir haben die visuelle Identität komplett erneuert und eine mehrsprachige Marketing-Plattform gelauncht.',
      },
      results: {
        en: [
          '12,400 monthly inbound B2B lead submissions',
          'Ranked #1 for core green energy keywords nationwide',
        ],
        de: [
          '12.400 monatliche Inbound-B2B-Lead-Anfragen',
          'Platz 1 für Kern-Suchbegriffe im Bereich Erneuerbare Energien bundesweit',
        ],
      },
      techStack: ['Figma', 'React', 'Contentful CMS', 'Tailwind CSS'],
    },
  },
];

export const getTranslatedPortfolioItem = (
  item: RawPortfolioItem,
  t: (en: string, de: string) => string
): PortfolioItem => ({
  id: item.id,
  title: t(item.title.en, item.title.de),
  client: item.client,
  category: item.category,
  categoryLabel: t(item.categoryLabel.en, item.categoryLabel.de),
  metric: item.metric,
  metricLabel: t(item.metricLabel.en, item.metricLabel.de),
  image: item.image,
  summary: t(item.summary.en, item.summary.de),
  fullDetails: {
    challenge: t(item.fullDetails.challenge.en, item.fullDetails.challenge.de),
    solution: t(item.fullDetails.solution.en, item.fullDetails.solution.de),
    results: t('en', 'de') === 'de' ? item.fullDetails.results.de : item.fullDetails.results.en,
    techStack: item.fullDetails.techStack,
  },
});

export const portfolioData: PortfolioItem[] = rawPortfolioData.map((item) =>
  getTranslatedPortfolioItem(item, (en) => en)
);

interface PortfolioSectionProps {
  onSelectProject: (project: PortfolioItem) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ onSelectProject }) => {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<'all' | 'web' | 'marketing' | 'invitations' | 'branding'>('all');
  const containerRef = useRef<HTMLDivElement>(null);

  // Scroll-Driven 3D Perspective Rotation
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 20,
    restDelta: 0.001,
  });

  const containerRotateX = useTransform(smoothProgress, [0, 0.5, 1], [18, 0, -14]);
  const containerRotateY = useTransform(smoothProgress, [0, 0.5, 1], [12, 0, -10]);
  const containerScale = useTransform(smoothProgress, [0, 0.5, 1], [0.92, 1.02, 0.95]);

  const translatedPortfolioData = rawPortfolioData.map((item) => getTranslatedPortfolioItem(item, t));

  const filteredProjects = filter === 'all'
    ? translatedPortfolioData
    : translatedPortfolioData.filter((p) => p.category === filter);

  return (
    <section ref={containerRef} id="portfolio" className="relative py-24 bg-[#070514] overflow-hidden perspective-1000">
      {/* Background Lighting */}
      <div className="absolute bottom-20 left-10 w-[500px] h-[500px] bg-[#2200EE]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#2200EE]/10 border border-[#2200EE]/30 text-xs font-bold uppercase tracking-wider text-[#5533FF] mb-4">
            <Award className="w-3.5 h-3.5" />
            <span>{t('Featured Case Studies', 'Ausgewählte Fallstudien')}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            {t('Proof of', 'Nachweisbarer')}{' '}
            <span className="text-[#5533FF]">{t('Outsized Impact', 'Erfolg')}</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-300">
            {t(
              'Explore how our high-octane engineering, digital marketing campaigns, and interactive invitation apps drive undeniable revenue and engagement.',
              'Entdecken Sie, wie unsere Web-Entwicklung, Marketing-Kampagnen und interaktiven Einladungen echten Umsatz steigern.'
            )}
          </p>
        </div>

        {/* Category Filters */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {[
            { id: 'all', label: t('All Projects', 'Alle Projekte') },
            { id: 'web', label: t('Web Design & Dev', 'Webdesign & Dev') },
            { id: 'marketing', label: t('Digital Marketing & SEO', 'Digitales Marketing & SEO') },
            { id: 'invitations', label: t('Digital Event Invites', 'Digitale Einladungen') },
            { id: 'branding', label: t('Branding & Strategy', 'Branding & Strategie') },
          ].map((cat) => (
            <motion.button
              key={cat.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(cat.id as any)}
              className={`relative px-4 py-2 rounded-full text-xs font-bold transition-all ${
                filter === cat.id
                  ? 'bg-[#2200EE] text-white shadow-[0_0_18px_#2200EE] border border-[#5533FF]'
                  : 'bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {cat.label}
            </motion.button>
          ))}
        </div>

        {/* Portfolio Showcase Grid with 3D Scroll Perspective */}
        <motion.div
          style={{
            rotateX: containerRotateX,
            rotateY: containerRotateY,
            scale: containerScale,
            transformStyle: 'preserve-3d',
          }}
          className="mt-8 sm:mt-14 grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <Card3DTilt key={project.id} maxDegree={16} className="h-full">
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => onSelectProject(project)}
                  style={{ transformStyle: 'preserve-3d' }}
                  className="group relative rounded-2xl sm:rounded-3xl bg-white/[0.03] border border-white/10 overflow-hidden hover:border-[#5533FF]/80 transition-all duration-300 shadow-xl hover:shadow-[0_20px_50px_-10px_rgba(34,0,238,0.5)] cursor-pointer flex flex-col justify-between h-full"
                >
                {/* Image Showcase Container */}
                <div className="relative h-36 sm:h-60 w-full overflow-hidden bg-slate-950" style={{ transformStyle: 'preserve-3d' }}>
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 opacity-85 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070514] via-[#070514]/40 to-transparent opacity-90 group-hover:opacity-75 transition-opacity" />

                  {/* Category Pill Overlay (Depth Layer: 30px) */}
                  <div className="absolute top-2 left-2 sm:top-4 sm:left-4 z-10" style={{ transform: 'translateZ(30px)' }}>
                    <span className="px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-[8px] sm:text-[10px] font-bold uppercase tracking-wider bg-black/75 backdrop-blur-md border border-white/20 text-white shadow-md">
                      {project.categoryLabel}
                    </span>
                  </div>

                  {/* Metric Floating Badge (Depth Layer: 50px - Pops Out!) */}
                  <div
                    style={{ transform: 'translateZ(50px)' }}
                    className="absolute bottom-2 right-2 sm:bottom-4 sm:right-4 bg-[#2200EE] text-white px-2 py-1 sm:px-3.5 sm:py-1.5 rounded-lg sm:rounded-xl shadow-[0_0_25px_#2200EE] border border-[#5533FF] flex items-center space-x-1 sm:space-x-2 z-20"
                  >
                    <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-300 shrink-0" />
                    <div>
                      <div className="text-xs sm:text-sm font-extrabold font-heading leading-none">
                        {project.metric}
                      </div>
                      <div className="text-[7px] sm:text-[9px] uppercase font-medium text-indigo-200 line-clamp-1">
                        {project.metricLabel}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Content Body (Depth Layers: 15px - 35px) */}
                <div className="p-3 sm:p-6 flex-1 flex flex-col justify-between" style={{ transformStyle: 'preserve-3d' }}>
                  <div>
                    <div className="text-[10px] sm:text-xs font-semibold text-gray-400" style={{ transform: 'translateZ(15px)' }}>
                      {project.client}
                    </div>
                    <h3
                      style={{ transform: 'translateZ(25px)' }}
                      className="mt-1 text-xs sm:text-xl font-bold text-white group-hover:text-[#5533FF] transition-colors leading-snug line-clamp-2"
                    >
                      {project.title}
                    </h3>
                    <p
                      style={{ transform: 'translateZ(18px)' }}
                      className="mt-1 sm:mt-2 text-[10px] sm:text-xs text-gray-300 line-clamp-2 leading-tight sm:leading-relaxed"
                    >
                      {project.summary}
                    </p>
                  </div>

                  {/* Footer Action (Depth Layer: 35px) */}
                  <div
                    style={{ transform: 'translateZ(35px)' }}
                    className="mt-3 sm:mt-6 pt-2 sm:pt-4 border-t border-white/10 flex items-center justify-between"
                  >
                    <span className="text-[9px] sm:text-xs font-bold text-gray-300 group-hover:text-white flex items-center space-x-1">
                      <span className="hidden sm:inline">{t('View Case Study Breakdown', 'Fallstudie Ansehen')}</span>
                      <span className="sm:hidden">{t('Case Study', 'Fallstudie')}</span>
                      <Zap className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-yellow-400" />
                    </span>
                    <Eye className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 group-hover:text-[#5533FF] transition-colors" />
                  </div>
                </div>
              </motion.div>
            </Card3DTilt>
          ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
