import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BaseViewComponent } from './base-view.component';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideToastr } from 'ngx-toastr';
import { provideTranslateService, TranslateLoader } from '@ngx-translate/core';
import { StaticTranslationLoader } from '../../utils/static-translator-loader';
import { provideRouter } from '@angular/router';

describe('BaseViewComponent', () => {
  let component: BaseViewComponent;
  let fixture: ComponentFixture<BaseViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BaseViewComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideToastr(),
        provideTranslateService({
          loader: {
            provide: TranslateLoader,
            useClass: StaticTranslationLoader,
          },
        }),
        provideRouter([]),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(BaseViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
