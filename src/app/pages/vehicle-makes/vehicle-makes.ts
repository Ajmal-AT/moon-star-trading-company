import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { ContentService } from '../../core/services/content.service';
import { whatsappUrl } from '../../core/contact';

interface VehicleMake {
  id: string;
  name: string;
  description: string;
  accent: string;
  image: string;
  imageAlt: string;
}

interface PartsCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  keywords: string;
}

interface VehicleMakesContent {
  eyebrow: string;
  title: string;
  description: string;
  searchPlaceholder: string;
  makesTitle: string;
  makesDescription: string;
  categoriesTitle: string;
  categoriesDescription: string;
  askPrice: string;
  viewParts: string;
  brandsTitle: string;
  brandsDescription: string;
  oemLabel: string;
  quoteTitle: string;
  quoteDescription: string;
  quoteButton: string;
  emptyTitle: string;
  emptyDescription: string;
  clearSearch: string;
  whatsappGreeting: string;
  makes: VehicleMake[];
  categories: PartsCategory[];
  partBrands: string[];
}

@Component({
  selector: 'app-vehicle-makes',
  standalone: true,
  imports: [DecimalPipe],
  templateUrl: './vehicle-makes.html',
  styleUrl: './vehicle-makes.scss'
})
export class VehicleMakes {
  private readonly content = inject(ContentService);

  protected readonly page =
    this.content.page<VehicleMakesContent>('vehicle-makes');

  protected readonly site = this.content.page<any>('site');

  protected readonly searchTerm = signal('');

  protected readonly filteredMakes = computed(() => {
    const data = this.page();
    const term = this.searchTerm().trim().toLowerCase();

    if (!data?.makes) return [];

    if (!term) return data.makes;

    return data.makes.filter((make) =>
      `${make.name} ${make.description} ${make.id}`
        .toLowerCase()
        .includes(term)
    );
  });

  protected readonly filteredCategories = computed(() => {
    const data = this.page();
    const term = this.searchTerm().trim().toLowerCase();

    if (!data?.categories) return [];

    if (!term) return data.categories;

    return data.categories.filter((category) =>
      `${category.name} ${category.description} ${category.keywords} ${category.id}`
        .toLowerCase()
        .includes(term)
    );
  });

  protected updateSearch(value: string): void {
    this.searchTerm.set(value);
  }

  protected clearSearch(): void {
    this.searchTerm.set('');
  }

  protected enquireMake(make: VehicleMake): void {
    const message =
      `Hello Moon Star Team,\n\n` +
      `I would like to enquire about spare parts for:\n` +
      `Vehicle Make: ${make.name}\n` +
      `Vehicle Type: ${make.description}\n\n` +
      `Please share the available parts, prices and delivery details.\n\nThank you.`;

    this.openWhatsApp(message);
  }

  protected enquireCategory(category: PartsCategory): void {
    const message =
      `Hello Moon Star Team,\n\n` +
      `I would like to enquire about the following spare parts category:\n` +
      `Category: ${category.name}\n\n` +
      `Please share product availability and pricing.\n\nThank you.`;

    this.openWhatsApp(message);
  }

  protected requestQuote(): void {
    const greeting =
      this.page()?.whatsappGreeting ??
      'Hello Moon Star Team, I would like to enquire about automobile spare parts.';

    this.openWhatsApp(greeting);
  }

  protected onImageError(event: Event): void {
    const image = event.target as HTMLImageElement;
    image.style.display = 'none';

    const fallback = image.parentElement?.querySelector(
      '.make-image-fallback'
    ) as HTMLElement | null;

    if (fallback) {
      fallback.style.display = 'grid';
    }
  }

  private openWhatsApp(message: string): void {
    const number = this.site()?.whatsapp;

    if (!number) {
      window.alert('WhatsApp contact number is unavailable.');
      return;
    }

    window.open(
      whatsappUrl(number, message),
      '_blank',
      'noopener,noreferrer'
    );
  }
}