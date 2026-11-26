import { Component, computed, inject, signal } from '@angular/core';
import { ContentService } from '../../core/services/content.service';
import { whatsappUrl } from '../../core/contact';

interface SafetyCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
}

@Component({
  selector: 'app-safety-items',
  standalone: true,
  imports: [],
  templateUrl: './safety-items.html',
  styleUrl: './safety-items.scss'
})
export class SafetyItems {
  private readonly content = inject(ContentService);

  protected readonly page = this.content.page<any>('safety-items');
  protected readonly site = this.content.page<any>('site');

  protected readonly searchTerm = signal('');

  protected readonly filteredCategories = computed(() => {
    const data = this.page();
    const categories = (data?.categories ?? []) as SafetyCategory[];

    const term = this.searchTerm().trim().toLowerCase();

    if (!term) {
      return categories;
    }

    return categories.filter(category => {
      const searchableText =
        `${category.name} ${category.description} ${category.id}`;

      return searchableText.toLowerCase().includes(term);
    });
  });

  protected readonly categoryCount = computed(() => {
    return String(this.filteredCategories().length).padStart(2, '0');
  });

  protected updateSearch(value: string): void {
    this.searchTerm.set(value);
  }

  protected clearSearch(): void {
    this.searchTerm.set('');
  }

  protected selectCategory(categoryId: string): void {
    const category = (
      this.page()?.categories ?? []
    ).find((item: SafetyCategory) => item.id === categoryId);

    if (!category) return;

    this.searchTerm.set(category.name);

    document.getElementById('safety-categories')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }

  protected enquireCategory(category: SafetyCategory): void {
    const number = this.site()?.whatsapp;

    if (!number) {
      window.alert('WhatsApp contact number is unavailable.');
      return;
    }

    const message =
      `MOON STAR TRADING COMPANY\n\n` +
      `SAFETY EQUIPMENT ENQUIRY\n\n` +
      `Category: ${category.name}\n` +
      `Requirement: ${category.description}\n\n` +
      `Please share product availability, pricing and suitable options.\n\n` +
      `Thank you.`;

    window.open(
      whatsappUrl(number, message),
      '_blank',
      'noopener,noreferrer'
    );
  }

  protected requestQuote(): void {
    const number = this.site()?.whatsapp;

    if (!number) {
      window.alert('WhatsApp contact number is unavailable.');
      return;
    }

    const message =
      `MOON STAR TRADING COMPANY\n\n` +
      `GENERAL SAFETY EQUIPMENT ENQUIRY\n\n` +
      `Hello Moon Star Team,\n\n` +
      `I am looking for safety equipment and PPE supplies for my workplace.\n` +
      `Please share your product catalogue, availability and quotation.\n\n` +
      `Thank you.`;

    window.open(
      whatsappUrl(number, message),
      '_blank',
      'noopener,noreferrer'
    );
  }

  protected onHeroImageError(event: Event): void {
    const image = event.target as HTMLImageElement;
    image.style.display = 'none';
    console.error('Safety hero image could not be loaded:', image.src);
  }
}