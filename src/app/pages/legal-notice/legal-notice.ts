import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Header } from '../../components/header/header';
import { Footer } from '../../components/footer/footer';
import { Language } from '../../services/language';
import { PERSONAL_DATA } from '../../data/personal.data';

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

    name = `${PERSONAL_DATA.firstName} ${PERSONAL_DATA.lastName}`.trim();
    street = PERSONAL_DATA.street;
    city = `${PERSONAL_DATA.postalCode} ${PERSONAL_DATA.city}`.trim();
    email = PERSONAL_DATA.email;
}