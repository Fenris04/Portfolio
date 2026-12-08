import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Header } from '../../components/header/header';
import { Footer } from '../../components/footer/footer';
import { Language } from '../../services/language';

@Component({
    selector: 'app-privacy-policy',
    imports: [
        Header,
        Footer,
        RouterLink
    ],
    templateUrl: './privacy-policy.html',
    styleUrl: './privacy-policy.scss'
})
export class PrivacyPolicy {

    /* Language */

    private languageService = inject(Language);

    translations = this.languageService.translations;


    /* Personal Information */

    name = '';
    street = '';
    city = '';
    email = 'deine@email.de';
}