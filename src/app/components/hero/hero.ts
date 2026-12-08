import { Component, inject } from '@angular/core';
import { Language } from '../../services/language';
import { PERSONAL_DATA } from '../../data/personal.data';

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

    name = `${PERSONAL_DATA.firstName} ${PERSONAL_DATA.lastName}`;
    email = PERSONAL_DATA.email;


    /* Social Links */

    githubUrl = PERSONAL_DATA.githubUrl;
    linkedinUrl = PERSONAL_DATA.linkedinUrl;
}