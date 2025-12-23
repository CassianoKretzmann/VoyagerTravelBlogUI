import { CommonModule } from '@angular/common';
import { Component, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { Locales, TranslateServiceUtil } from '../../utils/translate-service';

@Component({
  selector: 'app-locale-switcher',
  imports: [TranslateModule, FormsModule, CommonModule],
  templateUrl: './locale-switcher.component.html',
  styleUrl: './locale-switcher.component.scss',
  standalone: true,
})
export class LocaleSwitcherComponent {
  activeLocale: WritableSignal<string>;
  locales: Locales[];

  constructor(private translateServiceUtil: TranslateServiceUtil) {
    this.locales = this.translateServiceUtil.locales;
    this.activeLocale = this.translateServiceUtil.activeLocale;
    this.translateServiceUtil.setDefaultLanguage();
  }

  changeLocale(): void {
    this.translateServiceUtil.useLanguage();
  }
}
