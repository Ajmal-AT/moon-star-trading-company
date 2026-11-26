import { ComponentFixture, TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';

import { FooterComponent } from './footer';
import { ContentService } from '../../core/services/content.service';

describe('FooterComponent', () => {
  let component: FooterComponent;
  let fixture: ComponentFixture<FooterComponent>;

  const mockSite = signal({
    brand: 'Moon Star',
    tagline: 'TRADING COMPANY',

    phone: '+966570553126',
    phoneDisplay: '+966 57 055 3126',
    whatsapp: '966570553126',
    email: 'moonstardammam@gmail.com',
    whatsappGreeting: 'Hello Moon Star, I need a quote.',

    nav: [],
    searchLabel: 'Search',
    callLabel: 'Call us',
    whatsappLabel: 'Chat on WhatsApp',

    footer: {
      description: 'Your trusted partner for automotive spare parts.',
      quickLinksTitle: 'Quick Links',
      productsTitle: 'Our Products',
      contactTitle: 'Get in Touch',

      ctaTitle: 'Looking for the right parts?',
      ctaDescription: 'Talk to our team for product details.',
      ctaButton: 'Contact Our Team',

      homeLabel: 'Home',
      autoPartsLabel: 'Auto Spare Parts',
      vehicleMakesLabel: 'Vehicle Makes',
      safetyItemsLabel: 'Safety Items',
      branchesLabel: 'Our Branches',
      contactLabel: 'Contact Us',

      copyright: 'All rights reserved.',
      madeWith: 'Quality products. Reliable service.',
      locationLabel: 'Dammam, Saudi Arabia',

      phoneLabel: 'Call Us',
      emailLabel: 'Email Us',
      whatsappLabel: 'WhatsApp',
      backToTop: 'Back to top',

      links: [
        { label: 'Home', path: '/' },
        { label: 'Contact Us', path: '/contact' }
      ],

      productLinks: [
        { label: 'Auto Spare Parts', path: '/auto-spare-parts' }
      ]
    }
  });

  const contentServiceMock = {
    page: () => mockSite
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FooterComponent],
      providers: [
        {
          provide: ContentService,
          useValue: contentServiceMock
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(FooterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should display the company name', () => {
    expect(fixture.nativeElement.textContent).toContain('Moon Star');
  });

  it('should display the phone number', () => {
    expect(fixture.nativeElement.textContent)
      .toContain('+966 57 055 3126');
  });

  it('should display the company email', () => {
    expect(fixture.nativeElement.textContent)
      .toContain('moonstardammam@gmail.com');
  });

  it('should display navigation links', () => {
    expect(fixture.nativeElement.textContent).toContain('Home');
    expect(fixture.nativeElement.textContent).toContain('Contact Us');
  });

  it('should generate a valid telephone URL', () => {
    expect(component.telUrl).toBe('tel:+966570553126');
  });

  it('should generate a valid WhatsApp URL', () => {
    expect(component.whatsappUrl)
      .toContain('https://wa.me/966570553126');
  });

  it('should generate a valid email URL', () => {
    expect(component.mailUrl)
      .toBe('mailto:moonstardammam@gmail.com');
  });

  it('should return the current year', () => {
    expect(component.currentYear).toBe(new Date().getFullYear());
  });
});