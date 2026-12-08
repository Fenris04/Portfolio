import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Header } from '../../components/header/header';
import { Footer } from '../../components/footer/footer';
import { Language } from '../../services/language';

@Component({
    selector: 'app-legal-notice',
    imports: [
        Header,
        Footer,
        RouterLink
    ],
    templateUrl: './legal-notice.html',
    styleUrl: './legal-notice.scss'
})
export class LegalNotice {

    /* Language */

    private languageService = inject(Language);

    translations = this.languageService.translations;


    /* Personal Information */

    name = '';
    street = '';
    city = '';
    email = 'deine@email.de';
}