import { ComponentFixture, TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';

import { Branches } from './branches';
import { ContentService } from '../../core/services/content.service';

describe('Branches', () => {

  let component: Branches;
  let fixture: ComponentFixture<Branches>;

  const mockBranches = {
    eyebrow: 'OUR BRANCHES IN DAMMAM',
    title: 'Visit us at any of our three branches.',
    description: 'Find your nearest branch.',
    mainBranch: 'MAIN BRANCH',
    branchLabel: 'BRANCH',
    addressLabel: 'Address',
    directions: 'Get directions',
    whatsapp: 'WhatsApp',
    call: 'Call branch',
    brandsLabel: 'Available vehicle brands',

    hours: {
      label: 'Business Hours',
      days: 'Saturday – Thursday',
      time: '7:30 AM – 12:00 PM',
      closed: 'Friday',
    },

    hoursTitle: 'Visit us during business hours',
    hoursDescription: 'Our team is ready to help.',
    openDays: 'Working Days',
    workingHours: 'Working Hours',
    closedLabel: 'Weekly Holiday',

    whatsappMessage: 'Hello Moon Star',

    branches: [
      {
        id: 'main',
        name: 'Main Branch – Al Khodariyah',
        shortName: 'Main Branch',
        address: 'Dammam, Saudi Arabia',
        phone: '+966 57 055 3126',
        whatsapp: '966570553126',
        highlight: true,
        brands: ['Mitsubishi', 'Isuzu', 'Fuso', 'Mazda'],
      },
      {
        id: 'mazda',
        name: 'Mazda Branch',
        shortName: 'Mazda Branch',
        address: 'Al Khodariyah, Dammam',
        phone: '+966 55 887 6399',
        whatsapp: '966558876399',
        highlight: false,
        brands: ['Mitsubishi', 'Isuzu', 'Fuso', 'Mazda'],
      },
      {
        id: 'dallah',
        name: 'Dallah Branch',
        shortName: 'Dallah Branch',
        address: 'Dallah Industrial Area, Dammam',
        phone: '+966 53 975 5545',
        whatsapp: '966539755545',
        highlight: false,
        brands: ['Mitsubishi', 'Isuzu', 'Fuso'],
      },
    ],
  };

  beforeEach(async () => {

    await TestBed.configureTestingModule({
      imports: [Branches],
      providers: [
        {
          provide: ContentService,
          useValue: {
            page: () => signal(mockBranches),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Branches);

    component = fixture.componentInstance;

    fixture.detectChanges();

    await fixture.whenStable();

    fixture.detectChanges();
  });

  it('should create the branches component', () => {
    expect(component).toBeTruthy();
  });

  it('should display the branches heading', () => {
    const heading: HTMLElement =
      fixture.nativeElement.querySelector('h1');

    expect(heading.textContent).toContain('three branches');
  });

  it('should display three branch cards', () => {
    const cards =
      fixture.nativeElement.querySelectorAll('.branch-card');

    expect(cards.length).toBe(3);
  });

  it('should highlight the main branch', () => {
    const mainCard =
      fixture.nativeElement.querySelector('.branch-featured');

    expect(mainCard).toBeTruthy();
  });

  it('should display all three branch telephone numbers', () => {
    const phones =
      fixture.nativeElement.querySelectorAll('.branch-phone');

    expect(phones.length).toBe(3);
  });

  it('should display business hours', () => {
    const hours =
      fixture.nativeElement.querySelector('.business-hours');

    expect(hours).toBeTruthy();
  });

  it('should generate Google Maps directions links', () => {
    const links =
      fixture.nativeElement.querySelectorAll('.directions-btn');

    expect(links.length).toBe(3);

    expect(links[0].getAttribute('href'))
      .toContain('google.com/maps');
  });

});