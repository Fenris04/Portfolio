import { Component } from '@angular/core';

@Component({
    selector: 'app-header',
    imports: [],
    templateUrl: './header.html',
    styleUrl: './header.scss'
})
export class Header {
    currentLanguage: 'EN' | 'DE' = 'EN';
    menuOpen = false;

    // Change language
    toggleLanguage(): void {
        this.currentLanguage = this.currentLanguage === 'EN' ? 'DE' : 'EN';
    }

    // Toggle mobile menu
    toggleMenu(): void {
        this.menuOpen = !this.menuOpen;
    }

    // Close mobile menu
    closeMenu(): void {
        this.menuOpen = false;
    }
}