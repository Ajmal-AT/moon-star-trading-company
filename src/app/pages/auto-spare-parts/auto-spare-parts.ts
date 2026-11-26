import { Component, computed, inject, signal } from '@angular/core';

import { ContentService } from '../../core/services/content.service';
import { whatsappUrl } from '../../core/contact';

interface SparePart {
  id: string;
  name: string;
  oem: string;
  category: string;
  vehicle: string;
  description: string;
  icon: string;
  featured: boolean;
}

@Component({
  selector: 'app-auto-spare-parts',
  standalone: true,
  imports: [],
  templateUrl: './auto-spare-parts.html',
  styleUrl: './auto-spare-parts.scss',
})
export class AutoSpareParts {

  private readonly content = inject(ContentService);

  protected readonly page = this.content.page<any>('auto-parts');
  protected readonly site = this.content.page<any>('site');

  protected readonly searchTerm = signal('');
  protected readonly selectedCategory = signal('all');

  // FILTER PRODUCTS
  protected readonly filteredParts = computed(() => {
    const data = this.page();

    if (!data) return [];

    const search = this.searchTerm().trim().toLowerCase();
    const category = this.selectedCategory();

    return (data.parts as SparePart[]).filter(part => {

      const matchesCategory =
        category === 'all' || part.category === category;

      const matchesSearch =
        !search ||
        `${part.name} ${part.oem} ${part.vehicle} ${part.description}`
          .toLowerCase()
          .includes(search);

      return matchesCategory && matchesSearch;
    });
  });

  // SELECT CATEGORY
  protected selectCategory(id: string): void {
    this.selectedCategory.set(id);
  }

  // SEARCH PRODUCTS
  protected search(value: string): void {
    this.searchTerm.set(value);
  }

  // INDIVIDUAL PRODUCT WHATSAPP ENQUIRY
  protected enquire(part: SparePart): void {

    const number = this.site()?.whatsapp;

    if (!number) {
      alert('WhatsApp contact number is unavailable.');
      return;
    }

    const message = `
*MOON STAR TRADING COMPANY*

*SPARE PART ENQUIRY*

Product: ${part.name}
Part Number: ${part.oem}
Vehicle: ${part.vehicle}
Category: ${part.category}

I would like to know the availability and best price for this spare part.

Please share the product details and quotation.

Thank you.
    `.trim();

    window.open(
      whatsappUrl(number, message),
      '_blank',
      'noopener,noreferrer'
    );
  }

  // GENERAL QUOTATION
  protected requestQuote(): void {

    const number = this.site()?.whatsapp;

    if (!number) {
      alert('WhatsApp contact number is unavailable.');
      return;
    }

    const message = `
*MOON STAR TRADING COMPANY*

*GENERAL SPARE PARTS ENQUIRY*

Hello Moon Star Team,

I am looking for automobile spare parts.

Please help me with product availability, pricing and delivery information.

Thank you.
    `.trim();

    window.open(
      whatsappUrl(number, message),
      '_blank',
      'noopener,noreferrer'
    );
  }
}