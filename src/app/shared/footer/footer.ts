import { Component, inject, Signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ContentService } from '../../core/services/content.service';

interface FooterLink {
  label: string;
  path: string;
}

interface FooterContent {
  description: string;
  quickLinksTitle: string;
  productsTitle: string;
  contactTitle: string;
  ctaTitle: string;
  ctaDescription: string;
  ctaButton: string;
  homeLabel: string;
  autoPartsLabel: string;
  vehicleMakesLabel: string;
  safetyItemsLabel: string;
  branchesLabel: string;
  contactLabel: string;
  copyright: string;
  madeWith: string;
  locationLabel: string;
  phoneLabel: string;
  emailLabel: string;
  whatsappLabel: string;
  backToTop: string;
  links: FooterLink[];
  productLinks: FooterLink[];
}

interface SiteContent {
  brand: string;
  tagline: string;
  phone: string;
  phoneDisplay: string;
  whatsapp: string;
  email: string;
  whatsappGreeting: string;
  nav: FooterLink[];
  searchLabel: string;
  callLabel: string;
  whatsappLabel: string;
  footer: FooterContent;
}

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.scss'
})
export class FooterComponent {

  private readonly contentService = inject(ContentService);

  readonly site: Signal<SiteContent | null> =
    this.contentService.page('site') as unknown as Signal<SiteContent | null>;

  readonly currentYear = new Date().getFullYear();

  get telUrl(): string {
    const phone = this.site()?.phone ?? '';
    const normalizedPhone = phone.replace(/[^\d+]/g, '');

    return normalizedPhone ? `tel:${normalizedPhone}` : '';
  }

  get whatsappUrl(): string {
    const number = (this.site()?.whatsapp ?? '').replace(/\D/g, '');
    const greeting = this.site()?.whatsappGreeting ?? '';

    if (!number) {
      return '';
    }

    return `https://wa.me/${number}?text=${encodeURIComponent(greeting)}`;
  }

  get mailUrl(): string {
    const email = this.site()?.email ?? '';

    return email ? `mailto:${email}` : '';
  }

  scrollToTop(): void {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }
}