import { Component, inject } from '@angular/core';
import { Language } from '../../services/language';

@Component({
    selector: 'app-hero',
    imports: [],
    templateUrl: './hero.html',
    styleUrl: './hero.scss'
})
export class Hero {

    /* Language */

    private languageService = inject(Language);

    currentLanguage = this.languageService.currentLanguage;
    translations = this.languageService.translations;


    /* Personal Information */

    name = 'Dein Name';
    email = 'deine@email.de';

    githubUrl = '';
    linkedinUrl = '';
}