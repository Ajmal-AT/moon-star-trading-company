import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';

import { SafetyItems } from './safety-items';
import { ContentService } from '../../core/services/content.service';

describe('SafetyItems', () => {

  const mockPage = {
    eyebrow: 'SAFETY ITEMS DIVISION',
    title: 'Safety Equipment',
    titleAccent: '& PPE',
    description: 'Complete safety solutions.',
    heroImage: '/images/safety-items.png',
    heroImageAlt: 'Safety equipment',
    highlights: [],
    searchPlaceholder: 'Search safety products...',
    searchButton: 'Search',
    searchHint: 'We reply on WhatsApp.',
    heroTagTitle: 'SAFETY FIRST',
    heroTagDescription: 'Protection you can trust',
    heroTagBottomTitle: 'COMPLETE RANGE',
    heroTagBottomDescription: 'For every worksite',
    imageCaption: 'WORKPLACE SAFETY',
    sectionEyebrow: 'SAFETY ITEMS DIVISION',
    categoriesTitle: 'Protect every worker.',
    categoriesDescription: 'Safety supplies.',
    askPrice: 'Ask for price',
    brandsEyebrow: 'OUR PRODUCT PARTNERS',
    brandsTitle: 'Brands we carry',
    brandsDescription: 'Trusted safety brands.',
    quoteEyebrow: 'MOON STAR TRADING COMPANY',
    quoteTitle: 'Need safety supplies?',
    quoteDescription: 'Contact our team.',
    quoteButton: 'Request a quotation',
    emptyTitle: 'No safety categories found',
    emptyDescription: 'Try another search.',
    clearSearch: 'Clear search',
    categories: [
      {
        id: 'head-protection',
        name: 'Head Protection',
        description: 'Safety helmets and hard hats.',
        icon: '⛑️'
      },
      {
        id: 'eye-protection',
        name: 'Eye Protection',
        description: 'Safety glasses and goggles.',
        icon: '🥽'
      }
    ],
    brands: ['3M', 'Honeywell']
  };

  beforeEach(async () => {

    const contentMock = {
      page: (key: string) => signal(
        key === 'safety-items'
          ? mockPage
          : { whatsapp: '966570553126' }
      )
    };

    await TestBed.configureTestingModule({
      imports: [SafetyItems],
      providers: [
        {
          provide: ContentService,
          useValue: contentMock
        }
      ]
    }).compileComponents();

  });

  it('should create the component', () => {

    const fixture = TestBed.createComponent(SafetyItems);

    expect(fixture.componentInstance).toBeTruthy();

  });

  it('should display the safety page heading', () => {

    const fixture = TestBed.createComponent(SafetyItems);

    fixture.detectChanges();

    expect(
      fixture.nativeElement.querySelector('h1').textContent
    ).toContain('Safety Equipment');

  });

  it('should display all categories', () => {

    const fixture = TestBed.createComponent(SafetyItems);

    fixture.detectChanges();

    const cards =
      fixture.nativeElement.querySelectorAll('.safety-category-card');

    expect(cards.length).toBe(2);

  });

  it('should filter categories by search term', () => {

    const fixture = TestBed.createComponent(SafetyItems);

    fixture.detectChanges();

    const input: HTMLInputElement =
      fixture.nativeElement.querySelector('.safety-search input');

    input.value = 'helmet';
    input.dispatchEvent(new Event('input'));

    fixture.detectChanges();

    const cards =
      fixture.nativeElement.querySelectorAll('.safety-category-card');

    expect(cards.length).toBe(1);

    expect(cards[0].textContent).toContain('Head Protection');

  });

  it('should show empty state when no categories match', () => {

    const fixture = TestBed.createComponent(SafetyItems);

    fixture.detectChanges();

    const input: HTMLInputElement =
      fixture.nativeElement.querySelector('.safety-search input');

    input.value = 'unknown product';
    input.dispatchEvent(new Event('input'));

    fixture.detectChanges();

    expect(
      fixture.nativeElement.querySelector('.empty-state')
    ).toBeTruthy();

  });

  it('should clear the search term', () => {

    const fixture = TestBed.createComponent(SafetyItems);

    fixture.detectChanges();

    const input: HTMLInputElement =
      fixture.nativeElement.querySelector('.safety-search input');

    input.value = 'helmet';
    input.dispatchEvent(new Event('input'));

    fixture.detectChanges();

    const clearButton =
      fixture.nativeElement.querySelector('.search-clear');

    clearButton.click();

    fixture.detectChanges();

    expect(
      fixture.nativeElement.querySelectorAll('.safety-category-card').length
    ).toBe(2);

  });

});