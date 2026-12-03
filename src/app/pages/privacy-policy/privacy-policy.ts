import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Header } from '../../components/header/header';
import { Footer } from '../../components/footer/footer';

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
    name = 'Dein Name';
    street = 'Straße und Hausnummer';
    city = 'PLZ und Ort';
    country = 'Deutschland';
    email = 'deine@email.de';
}