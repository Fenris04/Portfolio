import { Component } from '@angular/core';

@Component({
    selector: 'app-about-me',
    imports: [],
    templateUrl: './about-me.html',
    styleUrl: './about-me.scss'
})
export class AboutMe {
    profileImage = '';

    introduction = 'I am a passionate frontend developer who enjoys creating modern, responsive and user-friendly web applications.';

    aboutItems = [
        {
            icon: 'assets/icons/about-me/location_on.svg',
            text: 'Based in Germany and open to remote work opportunities.'
        },
        {
            icon: 'assets/icons/about-me/cognition.svg',
            text: 'I enjoy learning new technologies and continuously improving my programming skills.'
        },
        {
            icon: 'assets/icons/about-me/quality.svg',
            text: 'I approach challenges with analytical thinking, creativity and persistence to find efficient solutions.'
        }
    ];
}