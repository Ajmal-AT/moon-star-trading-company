import { ComponentFixture, TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { VehicleMakes } from './vehicle-makes';
import { ContentService } from '../../core/services/content.service';

describe('VehicleMakes', () => {
  let fixture: ComponentFixture<VehicleMakes>;
  let component: VehicleMakes;

  const mockPage = {
    eyebrow: 'OUR VEHICLE RANGE',
    title: 'Vehicle Makes We Supply',
    description: 'Explore vehicle spare parts.',
    searchPlaceholder: 'Search vehicle makes...',
    makesTitle: 'MAKES WE SUPPLY',
    makesDescription: 'Parts for trusted manufacturers.',
    categoriesTitle: 'SPARE PARTS CATEGORIES',
    categoriesDescription: 'Explore our parts categories.',
    askPrice: 'Ask for price',
    viewParts: 'Enquire now',
    brandsTitle: 'PART BRANDS WE SUPPLY',
    brandsDescription: 'Quality parts from trusted brands.',
    oemLabel: 'Genuine OEM',
    quoteTitle: 'Looking for a specific spare part?',
    quoteDescription: 'Contact our team for availability.',
    quoteButton: 'Request a Quote',
    emptyTitle: 'No matching results',
    emptyDescription: 'Try another search.',
    clearSearch: 'Clear search',
    whatsappGreeting: 'Hello Moon Star Team.',
    makes: [
      {
        id: 'isuzu',
        name: 'ISUZU',
        description: 'Trucks & pickups',
        accent: 'red',
        image: '/images/vehicle-makes/isuzu-truck.png',
        imageAlt: 'Isuzu truck'
      },
      {
        id: 'mazda',
        name: 'MAZDA',
        description: 'Pickups & cars',
        accent: 'blue',
        image: '/images/vehicle-makes/mazda-car.png',
        imageAlt: 'Mazda car'
      }
    ],
    categories: [
      {
        id: 'engine',
        name: 'Engine Parts',
        description: 'Pistons and engine components.',
        icon: '⚙',
        keywords: 'engine piston'
      }
    ],
    partBrands: ['Genuine OEM', 'BOSCH']
  };

  const mockContentService = {
    page: (name: string) =>
      signal(
        name === 'site'
          ? { whatsapp: '966570553126' }
          : mockPage
      )
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VehicleMakes],
      providers: [
        {
          provide: ContentService,
          useValue: mockContentService
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(VehicleMakes);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should display the page title', () => {
    const element: HTMLElement = fixture.nativeElement;

    expect(element.textContent).toContain('Vehicle Makes We Supply');
  });

  it('should display vehicle makes', () => {
    const element: HTMLElement = fixture.nativeElement;

    expect(element.textContent).toContain('ISUZU');
    expect(element.textContent).toContain('MAZDA');
  });

  it('should display spare parts categories', () => {
    const element: HTMLElement = fixture.nativeElement;

    expect(element.textContent).toContain('Engine Parts');
  });

  it('should filter vehicle makes using the search input', () => {
    const input: HTMLInputElement =
      fixture.nativeElement.querySelector('.hero-search input');

    input.value = 'mazda';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    const element: HTMLElement = fixture.nativeElement;

    expect(element.textContent).toContain('MAZDA');
    expect(element.textContent).not.toContain('ISUZU');
  });

  it('should show empty state when no vehicle make or category matches', () => {
    const input: HTMLInputElement =
      fixture.nativeElement.querySelector('.hero-search input');

    input.value = 'no-such-vehicle';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    const element: HTMLElement = fixture.nativeElement;

    expect(element.textContent).toContain('No matching results');
  });
});