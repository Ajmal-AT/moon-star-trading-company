import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';

import { Contact } from './contact';

describe('Contact', () => {

  let component: Contact;
  let fixture: ComponentFixture<Contact>;
  let httpMock: HttpTestingController;

  const mockContact = {
    common: {
      phone: '+966570553126',
      phoneDisplay: '+966 57 055 3126',
      whatsapp: '966570553126',
      email: 'moonstardammam@gmail.com',
      mailingAddress: 'P.O. Box 7191, Dammam 32432',
      crVat: '2050234212 / 311288374600003',
      mainAddress: 'Omar Ibn Abdul Aziz Street, Dammam',
      hours: {
        days: 'Saturday – Thursday',
        time: '7:30 AM – 12:00 PM',
        closed: 'Friday',
      },
    },

    en: {
      eyebrow: 'WE ARE HERE TO HELP',
      title: 'Get in touch',
      description: 'Contact our team.',
      contactTitle: 'Contact information',
      contactDescription: 'Reach our team.',
      phoneLabel: 'PHONE',
      whatsappLabel: 'WHATSAPP',
      emailLabel: 'EMAIL',
      addressLabel: 'MAIN BRANCH',
      mailingLabel: 'MAILING ADDRESS',
      vatLabel: 'CR / VAT',
      branchesLink: 'Explore branches',
      chatButton: 'Chat with our team',
      hoursLabel: 'BUSINESS HOURS',
      hoursTitle: 'Opening hours',
      openDays: 'Working days',
      workingHours: 'Business hours',
      closedLabel: 'Weekly holiday',
      closedText: 'Closed',
      formEyebrow: 'SEND US A MESSAGE',
      formTitle: 'Request a quotation',
      formDescription: 'Complete the form.',
      nameLabel: 'Your full name',
      phoneFieldLabel: 'Mobile number',
      divisionLabel: 'Select division',
      needLabel: 'Your requirements',
      namePlaceholder: 'Enter your name',
      phonePlaceholder: 'Enter your phone',
      divisionPlaceholder: 'Choose division',
      needPlaceholder: 'Describe your requirements',
      nameRequired: 'Name required',
      phoneRequired: 'Phone required',
      phoneInvalid: 'Invalid phone',
      divisionRequired: 'Division required',
      needRequired: 'Requirement required',
      submitButton: 'Send enquiry',
      formNote: 'Sent through WhatsApp',
      whatsappMessageTitle: 'NEW CUSTOMER ENQUIRY',
      messageName: 'Name',
      messagePhone: 'Phone',
      messageDivision: 'Division',
      messageRequirement: 'Requirement',
      messageClosing: 'Thank you',
      divisions: [
        {
          value: 'Auto Spare Parts',
          label: 'Automobile Spare Parts',
        },
      ],
      footerNote: 'Moon Star Trading Company',
    },

    ar: {},
  };

  beforeEach(async () => {

    await TestBed.configureTestingModule({
      imports: [Contact],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);

    fixture = TestBed.createComponent(Contact);
    component = fixture.componentInstance;

    httpMock
      .expectOne('data/contact.json')
      .flush(mockContact);

    fixture.detectChanges();

  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load contact page content', () => {
    expect(fixture.nativeElement.textContent)
      .toContain('Get in touch');
  });

  it('should display the enquiry form', () => {
    const form: HTMLFormElement =
      fixture.nativeElement.querySelector('form');

    expect(form).toBeTruthy();
  });

  it('should display the business phone number', () => {
    expect(fixture.nativeElement.textContent)
      .toContain('+966 57 055 3126');
  });

});