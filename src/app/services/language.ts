import { Injectable, signal, computed } from '@angular/core';
import { EN } from '../translations/en';
import { DE } from '../translations/de';

export type LanguageCode = 'EN' | 'DE';

@Injectable({
    providedIn: 'root'
})
export class Language {

    /* Language State */

    private language = signal<LanguageCode>(
        this.getSavedLanguage()
    );

    currentLanguage = this.language.asReadonly();


    /* Translations */

    translations = computed(() => {
        return this.language() === 'DE' ? DE : EN;
    });


    /* Change Language */

    setLanguage(language: LanguageCode): void {
        this.language.set(language);

        if (typeof window !== 'undefined') {
            localStorage.setItem('language', language);
            document.documentElement.lang = language.toLowerCase();
        }
    }


    /* Toggle Language */

    toggleLanguage(): void {
        const nextLanguage = this.language() === 'EN' ? 'DE' : 'EN';

        this.setLanguage(nextLanguage);
    }


    /* Saved Language */

    private getSavedLanguage(): LanguageCode {
        if (typeof window === 'undefined') {
            return 'EN';
        }

        const savedLanguage = localStorage.getItem('language');
        const language = savedLanguage === 'DE' ? 'DE' : 'EN';

        document.documentElement.lang = language.toLowerCase();

        return language;
    }
}