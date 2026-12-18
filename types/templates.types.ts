export interface NavLink {
  id: string;
  label: string;
  href: string;
  children?: NavLink[];
}

export interface HeaderData {
  logo: string;
  logoAlt: string;
  brandName?: string;
  navLinks: NavLink[];
  ctaLabel: string;
  ctaHref: string;
}

export interface AffiliationPartner {
  id: string;
  name: string;
  shortCode: string;
  logo?: string;
  category: string;
  recognition: string;
  description: string;
  websiteLabel: string;
  overview: string;
  approvedStreams: string[];
  verificationSteps: string[];
}

export interface AffiliationsData {
  eyebrow: string;
  titleWhite: string;
  titleAccent: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  detailCtaLabel: string;
  image?: string;
  imageAlt?: string;
  partners: AffiliationPartner[];
}

export interface ProgramItem {
  id: string;
  title: string;
  level: string;
  duration: string;
  affiliation: string;
  eligibility: string;
  description: string;
  overview: string;
  highlights: string[];
  careers: string[];
  image: string;
  alt: string;
}

export interface FatBurningMetric {
  id: string;
  label: string;
  percentage: number;
}

export interface FatBurningTab {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  metrics: FatBurningMetric[];
}

export interface ServicesData {
  eyebrow: string;
  titleWhite: string;
  titleAccent: string;
  subtitle: string;
  viewAllLabel: string;
  viewAllHref: string;
  detailCtaLabel: string;
  items: ProgramItem[];
  fatBurningEyebrow?: string;
  fatBurningTitle?: string;
  fatBurningTabs?: FatBurningTab[];
}

export interface WhyChooseFeature {
  id: string;
  icon: 'contract' | 'clock' | 'equipment' | 'app';
  title: string;
  description: string;
}

export interface WhyChooseUsData {
  eyebrow: string;
  titleWhite: string;
  titleAccent: string;
  tagline: string;
  bullets: string[];
  centerImage: string;
  centerImageAlt: string;
  features: WhyChooseFeature[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  qualification: string;
  department: string;
  experience: string;
  bio: string;
  officeHours: string;
  subjects: string[];
  image: string;
  alt: string;
}

export interface TeamData {
  eyebrow: string;
  titleWhite: string;
  titleAccent: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  profileCtaLabel: string;
  members: TeamMember[];
}

export interface MembershipPlanItem {
  id: string;
  name: string;
  price: string;
  unit: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  variant: 'dark' | 'light';
}

export interface MembershipPricingData {
  eyebrow: string;
  titleWhite: string;
  titleAccent: string;
  subtitle: string;
  includedTitle: string;
  includedItems: string[];
  plans: MembershipPlanItem[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqData {
  eyebrow: string;
  titleWhite: string;
  titleAccent: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  items: FaqItem[];
}

export interface BreadcrumbPath {
  id: string;
  label: string;
  href?: string;
}

export interface PageBannerData {
  eyebrow: string;
  title: string;
  titleAccent: string;
  subtitle: string;
  bgImage?: string;
  bgImageAlt?: string;
  paths: BreadcrumbPath[];
}

export interface MissionVisionItem {
  id: string;
  title: string;
  description: string;
  points: string[];
}

export interface MissionVisionData {
  items: MissionVisionItem[];
}

export interface CoreValueItem {
  id: string;
  title: string;
  description: string;
}

export interface CoreValuesData {
  title: string;
  subtitle: string;
  values: CoreValueItem[];
}

export interface AboutPageData {
  banner: PageBannerData;
  missionVision: MissionVisionItem[];
  valuesTitle: string;
  valuesSubtitle: string;
  values: {
    id: string;
    title: string;
    description: string;
  }[];
}

export interface AdmissionsStep {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
}

export interface ScholarshipTier {
  id: string;
  title: string;
  criteria: string;
  benefit: string;
}

export interface AdmissionsPageData {
  banner: PageBannerData;
  stepsEyebrow: string;
  stepsTitle: string;
  stepsTitleAccent: string;
  steps: AdmissionsStep[];
  scholarshipsEyebrow: string;
  scholarshipsTitle: string;
  scholarshipsTitleAccent: string;
  scholarships: ScholarshipTier[];
}

export interface CertificateShowcaseItem {
  id: string;
  title: string;
  issuer: string;
  image: string;
  alt: string;
}

export interface AffiliationsPageData {
  banner: PageBannerData;
  verificationTitle: string;
  verificationSubtitle: string;
  verificationPoints: string[];
  backLabel: string;
  streamsTitle: string;
  stepsTitle: string;
  notFoundTitle: string;
  notFoundSubtitle: string;
  certificates?: CertificateShowcaseItem[];
}

export interface ProgramsPageData {
  banner: PageBannerData;
  filterAllLabel: string;
  applyButtonLabel: string;
  backToProgramsLabel: string;
  affiliationLabel: string;
  durationLabel: string;
  eligibilityLabel: string;
  highlightsTitle: string;
  careersTitle: string;
  notFoundTitle: string;
  notFoundSubtitle: string;
}

export interface FacultyPageData {
  banner: PageBannerData;
  backLabel: string;
  departmentLabel: string;
  experienceLabel: string;
  officeHoursLabel: string;
  subjectsTitle: string;
  notFoundTitle: string;
  notFoundSubtitle: string;
}

export interface ContactPageData {
  banner: PageBannerData;
  officeHoursTitle: string;
  officeHours: string;
  helplineTitle: string;
  helplineNote: string;
}

export interface InfoCardItem {
  id: string;
  badge: string;
  title: string;
  meta: string;
  description: string;
  points: string[];
  image?: string;
  imageAlt?: string;
}

export interface ApplyNowFormData {
  banner: PageBannerData;
  eyebrow: string;
  titleWhite: string;
  titleAccent: string;
  subtitle: string;
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  roleLabel: string;
  roles: string[];
  experienceLabel: string;
  experiencePlaceholder: string;
  resumeLabel: string;
  resumePlaceholder: string;
  messageLabel: string;
  messagePlaceholder: string;
  submitLabel: string;
  errorMessage: string;
}

export interface InfoSectionPageData {
  banner: PageBannerData;
  introTitle: string;
  introSubtitle: string;
  ctaLabel: string;
  ctaHref: string;
  items: InfoCardItem[];
}

export interface BlogArticle {
  id: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  title: string;
  excerpt: string;
  paragraphs: string[];
  takeaways: string[];
  image: string;
  alt: string;
}

export interface BlogPageData {
  banner: PageBannerData;
  homeEyebrow: string;
  homeTitleWhite: string;
  homeTitleAccent: string;
  homeSubtitle: string;
  viewAllLabel: string;
  readMoreLabel: string;
  backLabel: string;
  takeawaysTitle: string;
  moreArticlesTitle: string;
  notFoundTitle: string;
  notFoundSubtitle: string;
  articles: BlogArticle[];
}

export interface LegalSection {
  id: string;
  heading: string;
  body: string;
}

export interface LegalPageData {
  banner: PageBannerData;
  lastUpdated: string;
  sections: LegalSection[];
}

export interface SitemapGroup {
  id: string;
  title: string;
  description: string;
  icon?: 'club' | 'training' | 'tools' | 'community' | 'utility';
  links: NavLink[];
}

export interface SitemapPageData {
  banner: PageBannerData;
  searchPlaceholder?: string;
  totalPagesLabel?: string;
  emptySearchText?: string;
  groups: SitemapGroup[];
}

export interface NotFoundPageData {
  codeLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  homeCtaLabel: string;
  homeCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  quickLinksTitle: string;
  quickLinks: NavLink[];
}

export interface ThankYouPageData {
  banner: PageBannerData;
  badge: string;
  title: string;
  description: string;
  nextStepsTitle: string;
  nextSteps: string[];
  homeCtaLabel: string;
  homeCtaHref: string;
  programsCtaLabel: string;
  programsCtaHref: string;
}

export interface SocialLinkItem {
  id: string;
  platform: 'facebook' | 'instagram' | 'youtube' | 'linkedin';
  label: string;
  href: string;
}

export interface FooterData {
  logo: string;
  logoAlt: string;
  brandName?: string;
  taglineWhite: string;
  taglineAccent: string;
  quickLinksTitle: string;
  quickLinks: NavLink[];
  addressTitle: string;
  address: string;
  emailTitle: string;
  email: string;
  emailHref: string;
  phoneTitle: string;
  phone: string;
  phoneHref: string;
  socialLinks: SocialLinkItem[];
  copyrightPrefix: string;
  copyrightBrand: string;
  copyrightSuffix: string;
  poweredByPrefix: string;
  poweredByLabel: string;
  poweredByUrl: string;
  copyright?: string;
}

export interface ThemeConfig {
  fontFamily: string;
  displayFontFamily: string;
  serifFontFamily?: string;
}

export interface AgricultureHeroSlide {
  id: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
}

export interface AgricultureHeroData {
  slides: AgricultureHeroSlide[];
  videoLabel: string;
  videoHref: string;
  scrollLabel: string;
  scrollTarget: string;
}

export interface AgriculturePartnerItem {
  id: string;
  logo: string;
  logoAlt: string;
}

export interface AgriculturePartnersData {
  eyebrow?: string;
  heading?: string;
  items: AgriculturePartnerItem[];
}

export interface AgricultureAboutData {
  eyebrow: string;
  heading: string;
  ctaLabel: string;
  ctaHref: string;
  leadParagraph: string;
  bodyParagraph: string;
  signatureName: string;
  signatureRole: string;
}

export interface AgricultureCategoryCard {
  id: string;
  title: string;
  scriptLabel: string;
  image: string;
  imageAlt: string;
  href: string;
}

export interface AgricultureCategoriesData {
  watermark?: string;
  items: AgricultureCategoryCard[];
}

export interface AgricultureBenefitFeature {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface AgricultureBenefitsDarkData {
  eyebrow: string;
  heading: string;
  description: string;
  image: string;
  imageAlt: string;
  ctaLabel: string;
  ctaHref: string;
  features: AgricultureBenefitFeature[];
}

export interface AgricultureChecklistItem {
  id: string;
  text: string;
}

export interface AgricultureExperienceData {
  eyebrow: string;
  heading: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
  videoHref?: string;
  videoEmbedUrl: string;
  videoTitle: string;
  closeLabel: string;
  statValue: string;
  statLabel: string;
  checklist: AgricultureChecklistItem[];
}

export interface AgricultureStatCounter {
  id: string;
  value: string;
  label: string;
}

export interface AgricultureProductItem {
  id: string;
  category: string;
  title: string;
  description: string;
  price?: string;
  image: string;
  imageAlt: string;
}

export interface AgricultureProductsData {
  eyebrow: string;
  heading: string;
  ctaLabel: string;
  ctaHref: string;
  prevLabel: string;
  nextLabel: string;
  stats: AgricultureStatCounter[];
  items: AgricultureProductItem[];
}

export interface AgricultureCropHighlightItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface AgricultureCropHighlightsData {
  eyebrow: string;
  heading: string;
  ctaLabel: string;
  ctaHref: string;
  items: AgricultureCropHighlightItem[];
}

export interface AgricultureGalleryItem {
  id: string;
  category: string;
  title: string;
  image: string;
  imageAlt: string;
}

export interface AgricultureGalleryData {
  watermark?: string;
  eyebrow: string;
  heading: string;
  ctaLabel: string;
  ctaHref: string;
  loadMoreLabel?: string;
  noMoreLabel?: string;
  prevLabel: string;
  nextLabel: string;
  closeLabel: string;
  items: AgricultureGalleryItem[];
}

export interface AgricultureTestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  image: string;
  imageAlt: string;
}

export interface AgricultureTestimonialsData {
  eyebrow: string;
  heading: string;
  items: AgricultureTestimonialItem[];
}

export interface AgricultureBlogPost {
  id: string;
  category: string;
  date: string;
  author: string;
  title: string;
  image: string;
  imageAlt: string;
  href: string;
}

export interface AgricultureBlogData {
  eyebrow: string;
  heading: string;
  ctaLabel: string;
  ctaHref: string;
  posts: AgricultureBlogPost[];
}

export interface AgriculturePromoBannerItem {
  id: string;
  title: string;
  scriptLabel: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
}

export interface AgriculturePromoBannersData {
  headline?: string;
  items: AgriculturePromoBannerItem[];
}

export interface AgricultureContactData {
  eyebrow: string;
  heading: string;
  description: string;
  addressLabel: string;
  address: string;
  phoneLabel: string;
  phone: string;
  phoneHref: string;
  emailLabel: string;
  email: string;
  emailHref: string;
  ctaLabel: string;
  ctaHref: string;
  mapTitle: string;
  mapEmbedUrl: string;
}

export interface AgricultureAboutPageIntroData {
  eyebrow: string;
  heading: string;
  leadParagraph: string;
  bodyParagraph: string;
  image: string;
  imageAlt: string;
  stats: AgricultureStatCounter[];
}

export interface AgricultureHarvestStatementData {
  sideLabel: string;
  headlineLine1: string;
  headlineLine2: string;
  image: string;
}

export interface AgricultureSoilParameter {
  id: string;
  parameter: string;
  idealRange: string;
  purpose: string;
}

export interface AgricultureSoilStep {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
}

export interface AgricultureSoilTestingData {
  banner: PageBannerData;
  eyebrow: string;
  heading: string;
  leadParagraph: string;
  bodyParagraph: string;
  primaryImage: string;
  primaryImageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  tableTitle: string;
  colParameter: string;
  colRange: string;
  colPurpose: string;
  parameters: AgricultureSoilParameter[];
  stepsTitle: string;
  steps: AgricultureSoilStep[];
}

export interface AgricultureWholesaleTier {
  id: string;
  badge: string;
  title: string;
  description: string;
  points: string[];
  ctaLabel: string;
  ctaHref: string;
}

export interface AgricultureWholesaleStep {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
}

export interface AgricultureWholesaleData {
  banner: PageBannerData;
  eyebrow: string;
  heading: string;
  subtitle: string;
  tiers: AgricultureWholesaleTier[];
  stepsTitle: string;
  steps: AgricultureWholesaleStep[];
}

export interface AgricultureWorkshopItem {
  id: string;
  season: string;
  schedule: string;
  location: string;
  instructor: string;
  title: string;
  description: string;
  topics: string[];
  image: string;
  imageAlt: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface AgricultureWorkshopsData {
  banner: PageBannerData;
  eyebrow: string;
  heading: string;
  subtitle: string;
  topicsLabel: string;
  items: AgricultureWorkshopItem[];
}

export interface AgricultureGuideItem {
  id: string;
  topic: string;
  season: string;
  title: string;
  summary: string;
  tips: string[];
  image: string;
  imageAlt: string;
}

export interface AgricultureGuidesData {
  banner: PageBannerData;
  eyebrow: string;
  heading: string;
  subtitle: string;
  featuredLabel: string;
  featuredTitle: string;
  featuredDescription: string;
  featuredImage: string;
  featuredImageAlt: string;
  featuredPoints: string[];
  items: AgricultureGuideItem[];
}

export interface AgricultureSections {
  Header: { variants: { AgricultureHeader2: HeaderData } };
  AgricultureHero: { variants: { AgricultureHero2: AgricultureHeroData } };
  AgriculturePartnersBottom: { variants: { AgriculturePartnersBottom2: AgriculturePartnersData } };
  AgricultureAboutUs: { variants: { AgricultureAboutUs2: AgricultureAboutData } };
  AgricultureAboutPageIntro: { variants: { AgricultureAboutPageIntro2: AgricultureAboutPageIntroData } };
  AgricultureHarvestStatement: { variants: { AgricultureHarvestStatement2: AgricultureHarvestStatementData } };
  AgricultureCategories: { variants: { AgricultureCategories2: AgricultureCategoriesData } };
  AgricultureBenefitsDark: { variants: { AgricultureBenefitsDark2: AgricultureBenefitsDarkData } };
  AgricultureExperience: { variants: { AgricultureExperience2: AgricultureExperienceData } };
  AgricultureProducts: { variants: { AgricultureProducts2: AgricultureProductsData } };
  AgricultureCropHighlights: { variants: { AgricultureCropHighlights2: AgricultureCropHighlightsData } };
  AgricultureGallery: { variants: { AgricultureGallery2: AgricultureGalleryData } };
  AgricultureTestimonials: { variants: { AgricultureTestimonials2: AgricultureTestimonialsData } };
  AgricultureBlog: { variants: { AgricultureBlog2: AgricultureBlogData } };
  AgricultureContact: { variants: { AgricultureContact2: AgricultureContactData } };
  Certifications: { variants: { AgricultureCertifications2: AffiliationsData } };
  Classes: { variants: { AgricultureClasses2: ServicesData } };
  WhyChooseUs: { variants: { AgricultureWhyChooseUs2: WhyChooseUsData } };
  Trainers: { variants: { AgricultureTrainers2: TeamData } };
  GalleryPage: { variants: { AgricultureGalleryPage2: PageBannerData } };
  Faq: { variants: { AgricultureFaq2: FaqData } };
  AboutPage: { variants: { AgricultureAboutPage2: AboutPageData } };
  MissionVision: { variants: { AgricultureMissionVision2: MissionVisionData } };
  CoreValues: { variants: { AgricultureCoreValues2: CoreValuesData } };
  CertificationsPage: { variants: { AgricultureCertificationsPage2: AffiliationsPageData } };
  ClassesPage: { variants: { AgricultureClassesPage2: ProgramsPageData } };
  TrainersPage: { variants: { AgricultureTrainersPage2: FacultyPageData } };
  ContactPage: { variants: { AgricultureContactPage2: ContactPageData } };
  AgricultureSoilTesting: { variants: { AgricultureSoilTesting2: AgricultureSoilTestingData } };
  AgricultureWholesale: { variants: { AgricultureWholesale2: AgricultureWholesaleData } };
  AgricultureWorkshops: { variants: { AgricultureWorkshops2: AgricultureWorkshopsData } };
  AgricultureGuides: { variants: { AgricultureGuides2: AgricultureGuidesData } };
  TimetablePage: { variants: { AgricultureTimetablePage2: InfoSectionPageData } };
  CareersPage: { variants: { AgricultureCareersPage2: InfoSectionPageData } };
  ApplyNowPage: { variants: { AgricultureApplyNowPage2: ApplyNowFormData } };
  FacilitiesPage: { variants: { AgricultureFacilitiesPage2: InfoSectionPageData } };
  FaqPage: { variants: { AgricultureFaqPage2: PageBannerData } };
  BlogPage: { variants: { AgricultureBlogPage2: BlogPageData } };
  PrivacyPage: { variants: { AgriculturePrivacyPage2: LegalPageData } };
  TermsPage: { variants: { AgricultureTermsPage2: LegalPageData } };
  DisclaimerPage: { variants: { AgricultureDisclaimerPage2: LegalPageData } };
  SitemapPage: { variants: { AgricultureSitemapPage2: SitemapPageData } };
  NotFoundPage: { variants: { AgricultureNotFoundPage2: NotFoundPageData } };
  ThankYouPage: { variants: { AgricultureThankYouPage2: ThankYouPageData } };
}

export interface PageComponentRef {
  key: keyof AgricultureSections;
  component: string;
}

export interface AgricultureTemplateData {
  common: {
    theme: ThemeConfig;
    Footer: FooterData;
  };
  categories: {
    Agriculture: {
      sections: AgricultureSections;
    };
  };
  pages: Record<string, { components: PageComponentRef[] }>;
}
