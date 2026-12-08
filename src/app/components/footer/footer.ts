import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Language } from '../../services/language';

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

    name = 'Dein Name';
    email = 'deine@email.de';


    /* Social Links */

    githubUrl = '';
    linkedinUrl = '';


    /* Copyright */

    currentYear = new Date().getFullYear();
}