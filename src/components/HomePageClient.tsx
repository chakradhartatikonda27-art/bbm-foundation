"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Heart, ChevronDown, ChevronLeft, ChevronRight, BarChart3, Users, BookOpen, Megaphone, ArrowRight, Camera, Sparkles } from "lucide-react";
import DonateModal from "./DonateModal";
import PaymentScannerSection from "./PaymentScannerSection";

interface Program {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl?: string | null;
}

interface Story {
  id: string;
  title: string;
  author: string;
  challenge: string;
  intervention: string;
  outcome: string;
  quote?: string | null;
  imageUrl?: string | null;
}

interface Metric {
  id: string;
  label: string;
  value: string;
  verified: boolean;
}

interface GalleryItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  order: number;
}

interface HomePageClientProps {
  programs: Program[];
  stories: Story[];
  metrics: Metric[];
  galleryImages?: GalleryItem[];
  siteContent?: Record<string, any>;
}

export default function HomePageClient({ programs, stories, metrics, galleryImages: dbGalleryImages, siteContent }: HomePageClientProps) {
  const [isDonateOpen, setIsDonateOpen] = useState(false);
  const [selectedPurpose, setSelectedPurpose] = useState<string>("Where Needed Most");
  const [heroSlideIdx, setHeroSlideIdx] = useState(0);

  const openDonate = (purpose?: string) => {
    if (purpose) setSelectedPurpose(purpose);
    setIsDonateOpen(true);
  };

  const heroData = siteContent?.hero;
  const heroBadge = heroData?.badge || "Instant & Direct Impact";
  const heroTitle = heroData?.title || "YOU CAN PLAY A VITAL ROLE IN ATTAINING A WORLD WITHOUT ORPHANS";
  const heroHighlight = heroData?.highlight || "VITAL";
  const heroSubtitle = heroData?.subtitle || "Partnering with tribal, rural, and underprivileged communities across Andhra Pradesh and South India so millions of children grow up in safe families with quality education.";
  const heroBgImage = heroData?.backgroundImage || "";
  const heroPrimaryCtaText = heroData?.primaryCtaText || "I Want To Support Now";
  const heroPrimaryCtaLink = heroData?.primaryCtaLink || "/donate";
  const heroSecondaryCtaText = heroData?.secondaryCtaText || "Explore Our Work";
  const heroSecondaryCtaLink = heroData?.secondaryCtaLink || "#understanding-cause";

  const baseHeroSlides = [
    {
      url: "/real-photos/bbm-swarna-nandi-award-2026.jpg",
      caption: "State-Level Recognition — Swarna Nandi Awards 2026, Hyderabad",
    },
    {
      url: "/real-photos/bbm-rural-child-education-smile.jpg",
      caption: "Prerna Child Education & Study Kits — Narsipatnam, Andhra Pradesh",
    },
    {
      url: "/real-photos/bbm-dining-hall-free-meal-drive.jpg",
      caption: "Daily Wholesome Meals & Nutrition Support — Care Campus",
    },
    {
      url: "/real-photos/bbm-jntu-kakinada-conference.jpg",
      caption: "Human Rights & Child Advocacy Conference — JNTU Kakinada",
    },
    {
      url: "/real-photos/bbm-courtyard-learning-center.jpg",
      caption: "Grassroots Courtyard Learning Center — Rural Andhra Pradesh",
    },
  ];

  const isLegacyBg = !heroBgImage || heroBgImage.includes("upload.wikimedia") || heroBgImage.includes("unsplash");
  const heroSlides = (!isLegacyBg && !baseHeroSlides.some((s) => s.url === heroBgImage))
    ? [{ url: heroBgImage, caption: "BBM Foundation — Empowering Communities Across South India" }, ...baseHeroSlides]
    : (!isLegacyBg
        ? [
            baseHeroSlides.find((s) => s.url === heroBgImage)!,
            ...baseHeroSlides.filter((s) => s.url !== heroBgImage),
          ]
        : baseHeroSlides);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroSlideIdx((prev) => (prev + 1) % heroSlides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const cardsData = siteContent?.action_cards || [
    { title: "Helping Orphans Through Action", subtitle: "Learn more about our family-strengthening programs & learning communities.", buttonText: "I want to act right now", link: "/get-involved" },
    { title: "Making A Measurable Difference", subtitle: "Learn more about how we study data & measure our success.", buttonText: "I want to learn more", link: "/impact" },
    { title: "Resources To Create Change", subtitle: "Explore the BBM Roadmap, parenting guides & video library.", buttonText: "I want to read more", link: "/our-work" },
  ];

  const missionData = siteContent?.mission_vision;
  const missionBadge = missionData?.badge || "Our Mission & Vision";
  const missionHeading = missionData?.heading || "Building Stronger Families & Empowering Tribal & Rural Communities";
  const missionParagraph1 = missionData?.paragraph1 || "BBM Foundation is committed to creating sustainable social change through orphan care, tribal welfare, youth mentorship, and quality education access across Andhra Pradesh.";
  const missionParagraph2 = missionData?.paragraph2 || "We believe that every child deserves a loving family, quality education, and the opportunity to build a dignified future.";
  const missionImageUrl = missionData?.imageUrl || "/real-photos/bbm-courtyard-learning-center.jpg";

  const calloutData = siteContent?.callout;
  const calloutQuote = calloutData?.quote || "When we empower a single tribal or rural child with education and protection, we transform entire generations. BBM Foundation stands as a bridge of hope for every family.";
  const calloutAuthor = calloutData?.authorName || "Dr. B. Giribabu";
  const calloutRole = calloutData?.authorRole || "President & Managing Trustee";
  const calloutBgImage = calloutData?.bgImage || "/real-photos/bbm-swarna-nandi-award-2026.jpg";

  const defaultGalleryImages = [
    {
      title: "Prerna Child Literacy & Study Drive",
      category: "Narsipatnam, Andhra Pradesh",
      img: "/real-photos/bbm-rural-child-education-smile.jpg",
    },
    {
      title: "Daily Nutritious Food & Egg Support",
      category: "Community Nutrition Initiative, AP",
      img: "/real-photos/bbm-nutrition-meal-distribution.jpg",
    },
    {
      title: "Mega Dining Hall Free Meal Drive",
      category: "Nutrition & Care Facility, AP",
      img: "/real-photos/bbm-dining-hall-free-meal-drive.jpg",
    },
    {
      title: "Village Elders & Leadership Training",
      category: "Grassroots Advocacy & Protection",
      img: "/real-photos/bbm-village-elders-training-session.jpg",
    },
    {
      title: "Values, Hope & Pre-Meal Prayer Circle",
      category: "Child Care & Character Mentorship",
      img: "/real-photos/bbm-community-prayer-meal.jpg",
    },
    {
      title: "Swarna Nandi Awards 2026 Recognition",
      category: "Hyderabad, Telangana",
      img: "/real-photos/bbm-swarna-nandi-award-2026.jpg",
    },
    {
      title: "Narsipatnam Community Conclave",
      category: "Govt Junior College, Narsipatnam",
      img: "/real-photos/bbm-narsipatnam-felicitation.jpg",
    },
    {
      title: "Rural Women & Family Empowerment",
      category: "Community Outreach & Kinship Support",
      img: "/real-photos/bbm-rural-community-gathering.jpg",
    },
    {
      title: "BBM Foundation Family & Staff Gathering",
      category: "State Headquarters & Volunteer Team",
      img: "/real-photos/bbm-team-gathering-celebration.jpg",
    },
    {
      title: "JNTU Kakinada Awareness Conference",
      category: "Rights, Child Protection & Advocacy",
      img: "/real-photos/bbm-jntu-kakinada-conference.jpg",
    },
    {
      title: "National Leadership & Delegate Convention",
      category: "Hyderabad, Telangana",
      img: "/real-photos/bbm-national-convention-team.jpg",
    },
    {
      title: "Independence Day Community Outreach",
      category: "Patriotic Fellowship & Elders Support",
      img: "/real-photos/bbm-independence-day-community-outreach.jpg",
    },
  ];

  const galleryImages =
    dbGalleryImages && dbGalleryImages.length > 0
      ? dbGalleryImages.map((item) => ({
          title: item.title,
          category: item.category,
          img: item.imageUrl,
        }))
      : defaultGalleryImages;

  return (
    <div className="flex flex-col w-full animate-fade-up bg-white">
      {/* 1. HERO SECTION (Professional Rotating Backdrop Showcase + Executive Card) */}
      <section
        className="relative min-h-[86vh] sm:min-h-[92vh] -mt-20 pt-32 pb-16 sm:pt-36 sm:pb-20 flex flex-col justify-between items-center text-white overflow-hidden bg-slate-950"
        aria-label="Introduction Hero"
      >
        {/* Auto-Rotating Full-Bleed Background Photography */}
        {heroSlides.map((slide, idx) => (
          <div
            key={slide.url}
            className={`absolute inset-0 bg-cover bg-center transition-all duration-1000 ease-in-out ${
              idx === heroSlideIdx ? "opacity-100 scale-100" : "opacity-0 scale-105 pointer-events-none"
            }`}
            style={{ backgroundImage: `url('${slide.url}')` }}
            aria-hidden={idx !== heroSlideIdx}
          />
        ))}

        {/* Rich Editorial Gradient Overlay for Contrast & Polish */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(8, 22, 14, 0.72) 0%, rgba(10, 28, 18, 0.56) 48%, rgba(7, 20, 12, 0.88) 100%)",
          }}
        />

        {/* Subtle Hero Navigation Arrows (Desktop) */}
        <button
          type="button"
          onClick={() => setHeroSlideIdx((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
          aria-label="Previous hero highlight"
          className="hidden md:flex absolute left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/35 hover:bg-black/65 border border-white/20 text-white items-center justify-center backdrop-blur-md transition-all"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => setHeroSlideIdx((prev) => (prev + 1) % heroSlides.length)}
          aria-label="Next hero highlight"
          className="hidden md:flex absolute right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/35 hover:bg-black/65 border border-white/20 text-white items-center justify-center backdrop-blur-md transition-all"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Foreground Content */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-7 mt-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 backdrop-blur-md text-emerald-200 text-xs font-extrabold uppercase tracking-widest shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
            <span>{heroBadge}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-display font-black tracking-tight uppercase leading-[1.12] drop-shadow-xl max-w-5xl mx-auto">
            {heroTitle.includes(heroHighlight) ? (
              <>
                {heroTitle.split(heroHighlight)[0]}
                <span className="text-emerald-400 font-extrabold underline decoration-emerald-400 decoration-wavy">
                  {heroHighlight}
                </span>
                {heroTitle.split(heroHighlight)[1]}
              </>
            ) : (
              heroTitle
            )}
          </h1>

          <div className="max-w-3xl mx-auto bg-white/95 backdrop-blur-md p-6 sm:p-8 rounded-[2.25rem] shadow-2xl text-slate-800 border border-white/60 transform hover:scale-[1.01] transition-all">
            <p className="text-base sm:text-lg font-medium text-slate-700 leading-relaxed font-sans">
              {heroSubtitle}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              {heroPrimaryCtaLink === "/donate" || !heroPrimaryCtaLink ? (
                <button
                  type="button"
                  onClick={() => openDonate("Child & Family Support")}
                  className="px-8 py-3.5 rounded-full text-sm font-black bg-emerald-600 hover:bg-emerald-500 text-white shadow-xl shadow-emerald-600/30 transition-all scale-105 active:scale-95 flex items-center gap-2"
                >
                  <Heart className="w-4 h-4 fill-current" />
                  {heroPrimaryCtaText}
                </button>
              ) : (
                <Link
                  href={heroPrimaryCtaLink}
                  className="px-8 py-3.5 rounded-full text-sm font-black bg-emerald-600 hover:bg-emerald-500 text-white shadow-xl shadow-emerald-600/30 transition-all scale-105 active:scale-95 flex items-center gap-2"
                >
                  <Heart className="w-4 h-4 fill-current" />
                  {heroPrimaryCtaText}
                </Link>
              )}

              <Link
                href={heroSecondaryCtaLink || "#understanding-cause"}
                className="px-6 py-3.5 rounded-full text-sm font-bold bg-slate-100 hover:bg-white text-slate-800 transition-all border border-slate-200"
              >
                {heroSecondaryCtaText}
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Caption Pill, Slide Indicators & Scroll Cue */}
        <div className="relative z-10 w-full max-w-6xl mx-auto px-4 mt-8 flex flex-col items-center gap-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/45 backdrop-blur-md border border-white/15 text-[11px] sm:text-xs text-slate-200 font-medium">
            <Camera className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
            <span>{heroSlides[heroSlideIdx]?.caption}</span>
          </div>

          <div className="flex items-center gap-2">
            {heroSlides.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setHeroSlideIdx(idx)}
                aria-label={`View slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all ${
                  idx === heroSlideIdx ? "w-7 bg-emerald-400" : "w-2 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>

          <a
            href="#understanding-cause"
            className="w-11 h-11 rounded-full bg-emerald-500/20 hover:bg-emerald-500/40 text-emerald-300 border border-emerald-400/40 flex items-center justify-center transition-all animate-bounce"
            aria-label="Scroll to services"
          >
            <ChevronDown className="w-5 h-5" />
          </a>
        </div>
      </section>

      {/* 2. UNDERSTANDING THE ORPHAN CRISIS / SERVICE PILLARS (Enhanced with Card Header Photos) */}
      <section id="understanding-cause" className="py-20 sm:py-28 bg-[#f4f8f5]" aria-labelledby="understanding-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Dynamic Action Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <h2 id="understanding-heading" className="text-3xl sm:text-4xl font-display font-bold text-[#114227]">
              {siteContent?.action_cards?.sectionTitle || "Understanding Our Child & Family Mission"}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-medium">
              {siteContent?.action_cards?.sectionSubtitle || "How we build a future where every child has a strong family & life opportunities"}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {(() => {
              const rawCards = Array.isArray(siteContent?.action_cards?.cards)
                ? siteContent.action_cards.cards
                : (Array.isArray(siteContent?.action_cards) ? siteContent.action_cards : null);

              const defaultCards = [
                {
                  title: "Helping Orphans Through Action",
                  bullets: ["Family-strengthening programs", "Tribal child welfare", "Hope groups", "Educational initiatives"],
                  buttonText: "I want to act right now",
                  link: "/get-involved",
                  imageUrl: "/real-photos/bbm-child-literacy-program.jpg",
                },
                {
                  title: "Making A Measurable Difference",
                  bullets: ["Nutritious mid-day meal drives", "Community health tracking", "Child re-enrollment metrics"],
                  buttonText: "I want to learn more",
                  link: "/impact",
                  imageUrl: "/real-photos/bbm-nutrition-drive-rice-sambar.jpg",
                },
                {
                  title: "Resources To Create Change",
                  bullets: ["The BBM Roadmap", "Parenting in rural belts", "Advocacy resources", "Child protection guides"],
                  buttonText: "I want to read more",
                  link: "/our-work",
                  imageUrl: "/real-photos/bbm-nutrition-meal-distribution.jpg",
                },
              ];

              const isUnrelatedUrl = (url: string) =>
                !url ||
                url.includes("photo-1509062522246-3755977927d7") ||
                url.includes("photo-1551836022-d5d88e9218df") ||
                url.includes("photo-1497633762265-9d179a990aa6") ||
                url.includes("photo-1608408891486-ee21896898d9") ||
                url.includes("photo-1577896851231-70ef18881754") ||
                url.includes("photo-1603988363607-e1e4a66962c6") ||
                url.includes("photo-1596464716127-f2a82984de30") ||
                url.includes("photo-1509099836639-18ba1795216d") ||
                url.includes("photo-1588072432836-e10032774350") ||
                url.includes("photo-1524178232363-1fb2b075b655") ||
                url.includes("photo-1544717305-2782549b5136") ||
                url.includes("photo-1617634667039-8e4cb277ab46");

              const cardList = rawCards && rawCards.length > 0
                ? rawCards.map((c: any, i: number) => ({
                    title: c.title || defaultCards[i % 3].title,
                    bullets: typeof c.bullets === "string" 
                      ? c.bullets.split(",") 
                      : (Array.isArray(c.bullets) ? c.bullets : (c.subtitle ? [c.subtitle] : defaultCards[i % 3].bullets)),
                    buttonText: c.buttonText || defaultCards[i % 3].buttonText,
                    link: c.link || defaultCards[i % 3].link,
                    imageUrl: isUnrelatedUrl(c.imageUrl) ? defaultCards[i % 3].imageUrl : c.imageUrl,
                  }))
                : defaultCards;

              return cardList.map((card: any, idx: number) => (
                <div key={idx} className="bg-[#e9f2eb] rounded-[2rem] p-6 sm:p-8 border border-emerald-900/5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-6 overflow-hidden">
                  <div className="space-y-4">
                    {/* Header Image */}
                    <div className="relative rounded-2xl overflow-hidden h-44 shadow-sm border border-emerald-900/10">
                      <img
                        src={card.imageUrl || defaultCards[idx % 3].imageUrl}
                        alt={card.title}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm text-sky-600 flex items-center justify-center shadow-md">
                        {idx === 0 ? <Users className="w-5 h-5" /> : idx === 1 ? <BarChart3 className="w-5 h-5" /> : <BookOpen className="w-5 h-5" />}
                      </div>
                    </div>

                    <h3 className="text-xl font-bold font-display text-slate-800 leading-tight">
                      {card.title}
                    </h3>

                    <div className="space-y-2.5">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Learn more about our:</p>
                      <ul className="space-y-2 text-xs sm:text-sm text-slate-700 font-medium">
                        {card.bullets.map((item: string, bIdx: number) => (
                          <li key={bIdx} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-sky-500 mt-2 flex-shrink-0"></span>
                            <span>{item.trim()}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <Link
                    href={card.link || "/get-involved"}
                    className="w-full inline-flex items-center justify-center py-3.5 px-6 rounded-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-extrabold text-xs shadow-md transition-all"
                  >
                    {card.buttonText || "Learn More"}
                  </Link>
                </div>
              ));
            })()}
          </div>
        </div>
      </section>

      {/* 3. HOW YOU CAN HELP ORPHANED & VULNERABLE CHILDREN (100% Dynamic CMS) */}
      {(() => {
        const helpData = siteContent?.how_you_can_help;
        const sectionTitle = helpData?.sectionTitle || "How You Can Help Orphaned and Vulnerable Children";
        const sectionSubtitle = helpData?.sectionSubtitle || "Join hands to make a direct, tangible difference in a child's life today.";

        const card1Title = helpData?.card1Title || "Donate to BBM Foundation Today";
        const card1Desc = helpData?.card1Desc || "Be the one to bring a significant, lasting impact to the life of a tribal and rural child. Every contribution directly funds essential education kits, health care, and family preservation in Andhra Pradesh.";
        const card1PhotoUrl = (helpData?.card1PhotoUrl && !helpData.card1PhotoUrl.includes("photo-1596464716127-f2a82984de30") && !helpData.card1PhotoUrl.includes("Elementary_School.jpg"))
          ? helpData.card1PhotoUrl
          : "/real-photos/bbm-nutrition-meal-distribution.jpg";
        const card1Caption = helpData?.card1Caption || "❤️ Supporting 500+ vulnerable & underprivileged children in Andhra Pradesh this year";
        const card1Badge1 = helpData?.card1Badge1 || "100% Direct Field Aid";
        const card1Badge2 = helpData?.card1Badge2 || "Verified Transparent NGO";
        const card1Notice = helpData?.card1Notice || "Tax deductible under applicable guidelines";
        const card1ButtonText = helpData?.card1ButtonText || "I want to donate";

        const card2Title = helpData?.card2Title || "Stand with Tribal Children in Prayer & Support";
        const card2Desc = helpData?.card2Desc || "Unite in purpose. Transform rural and tribal communities across South India. Join our dedicated support & prayer network.";
        const card2Tag = helpData?.card2Tag || "Prayer & Hope Network";
        const card2PhotoUrl = (helpData?.card2PhotoUrl && !helpData.card2PhotoUrl.includes("photo-1582213782179-e0d53f98f2ca") && !helpData.card2PhotoUrl.includes("Lambadi_Woman.jpg"))
          ? helpData.card2PhotoUrl
          : "/real-photos/bbm-community-prayer-meal.jpg";
        const card2LinkText = helpData?.card2LinkText || "Join Support Network →";

        const card3Title = helpData?.card3Title || "Help Children in Andhra Pradesh Locally";
        const card3Desc = helpData?.card3Desc || "Join a vibrant community of local tribal elders, youth mentors, families, and advocates working together in Andhra Pradesh.";
        const card3Tag = helpData?.card3Tag || "Local Leadership";
        const card3PhotoUrl = (helpData?.card3PhotoUrl && !helpData.card3PhotoUrl.includes("photo-1531206715517-5c0ba140b2b8") && !helpData.card3PhotoUrl.includes("Chenchu_tribe.jpg"))
          ? helpData.card3PhotoUrl
          : "/real-photos/bbm-narsipatnam-felicitation.jpg";
        const card3LinkText = helpData?.card3LinkText || "Become a Local Leader →";

        return (
          <section className="py-20 sm:py-28 bg-white" aria-labelledby="help-children-heading">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              
              <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
                <h2 id="help-children-heading" className="text-3xl sm:text-4xl font-display font-bold text-[#114227]">
                  {sectionTitle}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 font-medium">
                  {sectionSubtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                
                {/* Card 1: Large Featured Donate Card */}
                <div className="lg:col-span-7 bg-gradient-to-br from-blue-50/50 via-white to-slate-50/50 rounded-[2rem] p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col justify-between hover:shadow-md transition-all">
                  <div className="space-y-5">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center shadow-sm">
                        <Heart className="w-6 h-6 fill-current" />
                      </div>
                      <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-100/80 px-3 py-1 rounded-full border border-blue-200">
                        Direct Impact
                      </span>
                    </div>

                    <div className="relative rounded-2xl overflow-hidden h-48 sm:h-56 border border-slate-100 shadow-inner group">
                      <img
                        src={card1PhotoUrl}
                        alt={card1Title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {card1Caption && (
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent flex items-end p-4">
                          <p className="text-white text-xs font-semibold">
                            {card1Caption}
                          </p>
                        </div>
                      )}
                    </div>

                    <div>
                      <h3 className="text-2xl font-bold font-display text-slate-900 leading-tight">
                        {card1Title}
                      </h3>
                      <p className="text-slate-600 text-sm mt-2 leading-relaxed">
                        {card1Desc}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-1">
                      <div className="flex items-center space-x-2 text-xs font-medium text-slate-700 bg-white p-2.5 rounded-xl border border-slate-200/80 shadow-2xs">
                        <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                        <span>{card1Badge1}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-xs font-medium text-slate-700 bg-white p-2.5 rounded-xl border border-slate-200/80 shadow-2xs">
                        <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                        <span>{card1Badge2}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 mt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <span className="text-xs text-slate-500 font-medium text-center sm:text-left">
                      {card1Notice}
                    </span>
                    <button
                      type="button"
                      onClick={() => openDonate("General Donation")}
                      className="w-full sm:w-auto inline-flex items-center justify-center py-3.5 px-8 rounded-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-extrabold text-sm shadow-md transition-all active:scale-95 flex-shrink-0"
                    >
                      {card1ButtonText}
                    </button>
                  </div>
                </div>

                {/* Card 2 & Card 3 Column */}
                <div className="lg:col-span-5 flex flex-col gap-8 justify-between">
                  
                  {/* Card 2: Stand with Orphans in Prayer */}
                  <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4 hover:shadow-md transition-all flex-1 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="w-10 h-10 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center">
                          <Heart className="w-5 h-5" />
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                          {card2Tag}
                        </span>
                      </div>

                      <div className="relative rounded-2xl overflow-hidden h-32 border border-slate-100 shadow-inner my-2">
                        <img
                          src={card2PhotoUrl}
                          alt={card2Title}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        />
                      </div>

                      <h3 className="text-lg font-bold font-display text-slate-900">
                        {card2Title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {card2Desc}
                      </p>
                    </div>

                    <Link
                      href="/get-involved"
                      className="inline-flex items-center text-xs font-bold text-[#2563eb] hover:underline pt-2"
                    >
                      {card2LinkText}
                    </Link>
                  </div>

                  {/* Card 3: Help Children Locally */}
                  <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4 hover:shadow-md transition-all flex-1 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="w-10 h-10 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center">
                          <Megaphone className="w-5 h-5" />
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-2.5 py-1 rounded-full border border-sky-200">
                          {card3Tag}
                        </span>
                      </div>

                      <div className="relative rounded-2xl overflow-hidden h-32 border border-slate-100 shadow-inner my-2">
                        <img
                          src={card3PhotoUrl}
                          alt={card3Title}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        />
                      </div>

                      <h3 className="text-lg font-bold font-display text-slate-900">
                        {card3Title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {card3Desc}
                      </p>
                    </div>

                    <Link
                      href="/get-involved"
                      className="inline-flex items-center text-xs font-bold text-[#2563eb] hover:underline pt-2"
                    >
                      {card3LinkText}
                    </Link>
                  </div>

                </div>
              </div>
            </div>
          </section>
        );
      })()}

      {/* 3.5 INSTANT PAYMENT SCANNER SECTION (UPI & QR Code) */}
      <PaymentScannerSection scannerData={siteContent?.payment_scanner} />

      {/* 4. NEW: PHOTO GALLERY / MOMENTS OF HOPE (Rich High-Res Field Photos) */}
      <section className="py-20 sm:py-28 bg-[#f4f8f5] border-t border-slate-200" aria-labelledby="gallery-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
              <Camera className="w-4 h-4" />
              <span>Field Moments & Photo Gallery</span>
            </div>
            <h2 id="gallery-heading" className="text-3xl sm:text-4xl font-display font-extrabold text-[#114227]">
              Moments of Hope Across Our Programs
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-medium">
              Real scenes from our school refurbishments, refresh camps, safety workshops, and community centers.
            </p>
          </div>

          {/* Photo Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {galleryImages.map((g, idx) => (
              <div
                key={idx}
                className="group relative rounded-3xl overflow-hidden shadow-md border border-slate-200 bg-slate-900 aspect-[4/3]"
              >
                <img
                  src={g.img}
                  alt={g.title}
                  className="w-full h-full object-cover opacity-90 group-hover:scale-110 group-hover:opacity-100 transition-all duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent p-6 flex flex-col justify-end">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-400">
                    {g.category}
                  </span>
                  <h3 className="text-base font-bold text-white font-display mt-0.5">
                    {g.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center pt-4">
            <Link
              href="/stories"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#114227] hover:bg-emerald-800 text-white font-black text-xs shadow-md transition-all"
            >
              Read Full Field Stories & Reports
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </section>

      {/* 5. ACTIVE PROGRAMS (Database Query Cards) */}
      <section className="py-20 bg-white border-t border-slate-200" aria-labelledby="programs-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 font-display">Our Key Initiatives</span>
              <h2 id="programs-heading" className="text-3xl font-display font-bold text-[#114227] mt-1">
                Explore Active Foundation Programs
              </h2>
            </div>
            <Link
              href="/our-work"
              className="inline-flex items-center px-6 py-2.5 rounded-full text-xs font-bold bg-[#114227] text-white hover:bg-emerald-800 transition-all shadow-sm"
            >
              See All Programs
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((prog) => (
              <div
                key={prog.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col justify-between hover:shadow-lg transition-all duration-300"
              >
                <div>
                  {prog.imageUrl ? (
                    <img
                      src={prog.imageUrl}
                      alt={prog.title}
                      className="w-full h-48 object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-48 bg-slate-100 flex items-center justify-center text-slate-400">
                      No Image Available
                    </div>
                  )}
                  <div className="p-6 space-y-3">
                    <span className="inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-200">
                      {prog.category}
                    </span>
                    <h3 className="text-base font-bold text-slate-900">{prog.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-3 font-light">
                      {prog.description}
                    </p>
                  </div>
                </div>
                <div className="p-6 pt-0">
                  <button
                    type="button"
                    onClick={() => openDonate(prog.title)}
                    className="inline-flex items-center text-xs font-bold text-emerald-700 hover:text-emerald-900 group transition-colors"
                  >
                    Sponsor This Program
                    <ArrowRight className="w-4 h-4 ml-1.5 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. IMPACT METRICS & VERIFICATION */}
      <section className="py-20 bg-[#f4f8f5]" aria-labelledby="metrics-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#114227] text-white rounded-[2.5rem] p-8 sm:p-12 shadow-xl border border-emerald-900/30">
            <div className="max-w-3xl mb-10 space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">Measurable Reach</span>
              <h2 id="metrics-heading" className="text-3xl sm:text-4xl font-display font-bold">
                Transparent & Audited Community Impact
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-white/10 pt-8">
              {metrics.map((m) => (
                <div key={m.id} className="space-y-1">
                  <span className="text-xs text-emerald-200/80 font-medium block">{m.label}</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-black text-white">{m.value}</span>
                    {m.verified && (
                      <span className="text-[9px] uppercase font-bold text-emerald-400 border border-emerald-400/40 px-1.5 py-0.5 rounded bg-emerald-400/10">
                        Verified
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. CALL TO ACTION STRIP */}
      <section className="bg-gradient-to-r from-[#114227] to-[#165a34] text-white py-16">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold">
            Ready to Play Your Vital Role?
          </h2>
          <p className="text-sm sm:text-base text-emerald-100/90 max-w-2xl mx-auto font-light leading-relaxed">
            Your single contribution creates ripples of positive change in children's education, family stability, and community hope.
          </p>
          <div className="pt-2 flex justify-center gap-4">
            <button
              type="button"
              onClick={() => openDonate("General Support")}
              className="px-9 py-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white font-black text-sm shadow-xl transition-all scale-105"
            >
              Donate To BBM Foundation Now
            </button>
          </div>
        </div>
      </section>

      {/* Global Donate Modal */}
      <DonateModal
        isOpen={isDonateOpen}
        onClose={() => setIsDonateOpen(false)}
        defaultPurpose={selectedPurpose}
      />
    </div>
  );
}
