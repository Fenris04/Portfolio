import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-footer',
    imports: [RouterLink],
    templateUrl: './footer.html',
    styleUrl: './footer.scss'
})
export class Footer {
    name = 'Dein Name';
    email = 'deine@email.de';
    location = 'Germany';

    githubUrl = '';
    linkedinUrl = '';

    currentYear = new Date().getFullYear();
}