import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Language } from '../../services/language';
import { PERSONAL_DATA } from '../../data/personal.data';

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


    /* Logo */

    logo = PERSONAL_DATA.logo;
    logoHover = PERSONAL_DATA.logoHover;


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