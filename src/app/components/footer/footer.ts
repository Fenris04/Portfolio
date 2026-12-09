import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Language } from '../../services/language';
import { PERSONAL_DATA } from '../../data/personal.data';

@Component({
    selector: 'app-footer',
    imports: [RouterLink],
    templateUrl: './footer.html',
    styleUrl: './footer.scss'
})
export class Footer {

    /* Language */

    private languageService = inject(Language);

    translations = this.languageService.translations;


    /* Personal Information */

    name = `${PERSONAL_DATA.firstName} ${PERSONAL_DATA.lastName}`;
    email = PERSONAL_DATA.email;


    /* Logo */

    logo = PERSONAL_DATA.logo;
    logoHover = PERSONAL_DATA.logoHover;


    /* Social Links */

    githubUrl = PERSONAL_DATA.githubUrl;
    linkedinUrl = PERSONAL_DATA.linkedinUrl;


    /* Copyright */

    currentYear = new Date().getFullYear();
}