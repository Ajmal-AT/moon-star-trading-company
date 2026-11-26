
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';

import { Home } from './home';

import { ContentService } from '../../core/services/content.service';
import { SearchService } from '../../core/services/search.service';

describe('Home', () => {

  let component: Home;
  let fixture: ComponentFixture<Home>;

  const mockHome = {
    heroImage: '',
    hero: {
      eyebrow: '22 YEARS IN AUTO SPARE PARTS',
      titleFirst: 'Automobile',
      titleSecond: 'Spare',
      titleHighlight: 'Parts',
      subtitle: 'Genuine Parts • Wide Range • Best Price',
      searchPlaceholder: 'Search products...',
      searchButton: 'Search',
      searchHint: 'We reply on WhatsApp.',
      imageAlt: 'Automobile spare parts',
    },
    features: [
      { icon: '🏅', title: 'Genuine Parts' },
      { icon: '🚚', title: 'Fast Delivery' },
    ],
    categoriesTitle: 'Explore Our Categories',
    categoriesSubtitle: 'Find the right products.',
    categories: [
      {
        id: 'engine',
        icon: '🔧',
        name: 'Engine Parts',
        route: '/auto-spare-parts',
      },
      {
        id: 'safety',
        icon: '🦺',
        name: 'Safety Items',
        route: '/safety-items',
      },
    ],
    about: {
      eyebrow: 'WHY MOON STAR',
      title: 'One supplier for your vehicles and your people.',
      description: 'Over 22 years of experience.',
    },
    benefits: [
      {
        icon: '🏆',
        title: 'Experience',
        description: 'Over 22 years of experience.',
      },
    ],
    cta: {
      eyebrow: 'NEED A SPARE PART?',
      title: 'Find the right part.',
      description: 'Contact our team.',
      button: 'Contact us on WhatsApp',
    },
  };

  const mockSite = {
    whatsapp: '966570553126',
    whatsappGreeting: 'Hello Moon Star, I need a quote.',
  };

  beforeEach(async () => {

    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [
        {
          provide: ContentService,
          useValue: {
            page: (name: string) =>
              signal(name === 'home' ? mockHome : mockSite),
          },
        },
        {
          provide: SearchService,
          useValue: {
            open: () => undefined,
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Home);

    component = fixture.componentInstance;

    fixture.detectChanges();

    await fixture.whenStable();

    fixture.detectChanges();
  });

  it('should create the homepage', () => {
    expect(component).toBeTruthy();
  });

  it('should display the homepage title', () => {
    const heading: HTMLElement =
      fixture.nativeElement.querySelector('.hero-title');

    expect(heading.textContent).toContain('Automobile');
  });

  it('should display product categories', () => {
    const categories =
      fixture.nativeElement.querySelectorAll('.category-card');

    expect(categories.length).toBe(2);
  });

  it('should display the about section', () => {
    const about: HTMLElement =
      fixture.nativeElement.querySelector('.about-heading');

    expect(about.textContent).toContain('One supplier');
  });

});
