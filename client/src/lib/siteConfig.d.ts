export interface SocialLinks {
  facebook: string;
  instagram: string;
  twitter: string;
  linkedin: string;
  youtube: string;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  whatsappNumber: string;
  defaultWhatsAppMessage: string;
  phone: string;
  email: string;
  address: string;
  socialLinks: SocialLinks;
}

export declare const siteConfig: SiteConfig;
export declare function getWhatsAppLink(message?: string): string;

export default siteConfig;
