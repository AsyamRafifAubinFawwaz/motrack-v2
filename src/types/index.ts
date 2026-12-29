export type InvoiceCategory = "WEB" | "DSN" | "CPY" | "KLS";
export type DiscountType = "none" | "percent" | "nominal";

export interface InvoiceItem {
  id: number;
  description: string;
  price: number;
  qty: number;
}

export interface InvoiceDiscount {
  type: DiscountType;
  value: number;
  label?: string;
}

export interface InvoiceData {
  sender: {
    name: string;
    address: string;
    phone: string;
    email: string;
  };
  customer: string;
  invoiceCategory: InvoiceCategory;
  invoiceDate: string;
  invoiceCounter: number;
  items: InvoiceItem[];
  discount: InvoiceDiscount;
  payment: {
    method: string;
    details: string;
    accountName: string;
    instruction: string;
  };
}

export type PricingTabId = "website" | "copywriting" | "coding";

export interface PricingPlan {
  id: string;
  name: string;
  badge?: string;
  badgeVariant?: "default" | "warning";
  description: string;
  priceLabel: string;
  price: string;
  features: string[];
  featured?: boolean;
  ctaLabel: string;
  waMessage: string;
  secondaryLink?: { label: string; to: string };
}

export interface PricingTab {
  id: PricingTabId;
  label: string;
  subtitle: string;
  plans: PricingPlan[];
}

export interface AddonItem {
  id: string;
  name: string;
  description: string;
  price: string;
  waMessage: string;
}

export type PortfolioCategory = "Website" | "Sistem Informasi" | "Kafe & F&B";

export type PortfolioProjectType =
  | "Proyek Klien"
  | "Kolaborasi"
  | "Proyek Mandiri";

export interface PortfolioWorkflowStep {
  step: number;
  title: string;
  description: string;
}

export interface PortfolioRoleFeature {
  role: string;
  items: string[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  subtitle?: string;
  category: PortfolioCategory;
  projectType: PortfolioProjectType;
  clientOrPartner?: string;
  year?: string;
  description: string;
  benefits: string[];
  features: string[];
  workflow?: PortfolioWorkflowStep[];
  roleFeatures?: PortfolioRoleFeature[];
  image?: string;
  gallery?: string[];
  liveUrl?: string;
  waMessage?: string;
}

export interface NavItem {
  label: string;
  href: string;
  isRoute?: boolean;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
}

export interface WorkflowStep {
  step: number;
  title: string;
  description: string;
  icon: "MessageCircle" | "ClipboardList" | "Code2" | "Rocket";
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  highlight: string;
  icon: "Globe" | "Coffee" | "GraduationCap" | "FileText";
}
