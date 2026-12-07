import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Language } from '../../services/language';

@Component({
    selector: 'app-header',
    imports: [RouterLink],
    templateUrl: './header.html',
    styleUrl: './header.scss'
})
export class Header {

    /* Language */

    private languageService = inject(Language);

    currentLanguage = this.languageService.currentLanguage;
    translations = this.languageService.translations;


    /* Mobile Menu */

    menuOpen = false;


    /* Toggle Language */

    toggleLanguage(): void {
        this.languageService.toggleLanguage();
    }


    /* Toggle Menu */

    toggleMenu(): void {
        this.menuOpen = !this.menuOpen;
    }


    /* Close Menu */

    closeMenu(): void {
        this.menuOpen = false;
    }
}