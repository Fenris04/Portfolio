import { Component } from '@angular/core';

@Component({
    selector: 'app-hero',
    imports: [],
    templateUrl: './hero.html',
    styleUrl: './hero.scss'
})
export class Hero {
    name = 'Dein Name';
    email = 'deine@email.de';

    githubUrl = '';
    linkedinUrl = '';

    marqueeItems = [
        'Available for remote work',
        'Frontend Developer',
        'Based in Germany',
        'Open to work'
    ];
}