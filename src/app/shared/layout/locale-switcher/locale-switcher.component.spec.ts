import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LocaleSwitcherComponent } from './locale-switcher.component';
import { TranslateLoader } from '@ngx-translate/core';
import { provideTranslateService } from '@ngx-translate/core';
import { StaticTranslationLoader } from '../../utils/static-translator-loader';

describe('LocaleSwitcherComponent', () => {
  let component: LocaleSwitcherComponent;
  let fixture: ComponentFixture<LocaleSwitcherComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LocaleSwitcherComponent],
      providers: [
        provideTranslateService({
          loader: {
            provide: TranslateLoader,
            useClass: StaticTranslationLoader,
          },
        }),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(LocaleSwitcherComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
