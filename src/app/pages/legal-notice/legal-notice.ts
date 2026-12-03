import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Header } from '../../components/header/header';
import { Footer } from '../../components/footer/footer';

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
    name = 'Dein Name';
    street = 'Straße und Hausnummer';
    city = 'PLZ und Ort';
    country = 'Deutschland';
    email = 'deine@email.de';
}