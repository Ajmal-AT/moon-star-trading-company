
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { provideRouter } from '@angular/router';

import { AutoSpareParts } from './auto-spare-parts';
import { ContentService } from '../../core/services/content.service';

describe('AutoSpareParts', () => {

  let component: AutoSpareParts;
  let fixture: ComponentFixture<AutoSpareParts>;

  beforeEach(async () => {

    await TestBed.configureTestingModule({
      imports: [AutoSpareParts],
      providers: [
        provideRouter([]),
        {
          provide: ContentService,
          useValue: {
            page: () => signal(null)
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(AutoSpareParts);
    component = fixture.componentInstance;

    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initially have no filtered products', () => {
    expect((component as any).filteredParts()).toEqual([]);
  });

});
