export interface ClientReview {
  id: string;
  name: string;
  role: string;
  location: string;
  metric: string;
  highlight: string;
  text: string;
}

export const clientReviews: ClientReview[] = [
  {
    id: "aura-dental",
    name: "Dr. Vikram Sethi",
    role: "Founder & Clinical Director, Aura Dental & Aesthetics",
    location: "New Delhi, India",
    metric: "+320% Patient Inquiries",
    highlight: "Hyper-local search dominance and high-converting dental implant landing pages",
    text: "Socialtechs completely overhauled our patient acquisition model. Within 60 days of rolling out our localized Google Ads and hyper-local SEO across Delhi NCR, our cosmetic dentistry and dental implant consultations grew by over 300%. Kunal and his marketing team don't just generate clicks; they deliver genuine, high-value consultations."
  },
  {
    id: "vedaluxe-organics",
    name: "Aanya Verma",
    role: "Co-Founder & CEO, VedaLuxe Organics",
    location: "Mumbai, India",
    metric: "4.8x Meta Ads ROAS",
    highlight: "Fast D2C storefront, high-converting ad creatives, and automated WhatsApp cart recovery",
    text: "Scaling a direct-to-consumer organic skincare brand in a crowded market requires both technical performance and razor-sharp marketing. Socialtechs rebuilt our store for sub-second mobile loading and designed Meta campaigns that consistently yield a 4.8x ROAS. Their WhatsApp cart recovery funnel alone recovered 18% of abandoned checkouts in month one."
  },
  {
    id: "nexus-cloud",
    name: "Rohit Malhotra",
    role: "VP of Growth, NexusCloud Solutions",
    location: "Bengaluru, India",
    metric: "+160% B2B Pipeline Growth",
    highlight: "Comprehensive technical SEO audit, high-intent keyword positioning, and React web redesign",
    text: "For a B2B SaaS platform, vanity pageviews are useless without pipeline contribution. Socialtechs redesigned our web application with modern React architecture, resolved Core Web Vitals bottlenecks, and executed an intent-driven SEO roadmap that propelled us to page 1 for critical SaaS search terms. Our inbound enterprise demo requests have never been stronger."
  },
  {
    id: "urbannest-interiors",
    name: "Kavita Singhania",
    role: "Principal Architect & Director, UrbanNest Living",
    location: "Greater Noida, India",
    metric: "3.5x High-Value Project Leads",
    highlight: "Luxury brand positioning, interactive portfolio showcase, and Google Local 3-Pack rankings",
    text: "Our luxury architecture and interior design studio required a digital presence that mirrored our craft. Socialtechs crafted an elegant, lightning-fast portfolio site and elevated our visibility across Google Local searches in Delhi NCR. The caliber of homeowners and commercial clients reaching out to us has risen dramatically."
  },
  {
    id: "skillsphere-academy",
    name: "Arjun Nair",
    role: "Founder, SkillSphere Academy",
    location: "Hyderabad, India",
    metric: "14,500+ Active Learners",
    highlight: "Full-stack educational portal development, YouTube/Meta ads, and streamlined student onboarding",
    text: "Socialtechs engineered our online learning platform from the ground up with impeccable performance and zero downtime. Simultaneously, their performance marketing campaigns slashed our cost-per-lead by 45% while scaling enrollments across tier-1 and tier-2 cities. Having a single agency manage development and user acquisition gave us a huge unfair advantage."
  },
  {
    id: "roastery-co",
    name: "Pooja Hegde & Rohan Mehta",
    role: "Founders, The Roastery Collective",
    location: "Gurugram, India",
    metric: "+215% Subscription Growth",
    highlight: "Omnichannel brand strategy, automated retention funnels, and local store traffic campaigns",
    text: "From filling seats in our Gurugram café locations to driving recurring roasted bean subscriptions nationwide, Socialtechs handled the entire digital ecosystem. Their hyper-targeted Instagram campaigns and automated customer loyalty flows created an immediate surge in repeat orders and footfall."
  }
];
