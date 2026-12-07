import { Component, inject, computed } from '@angular/core';
import { Language } from '../../services/language';

@Component({
    selector: 'app-about-me',
    imports: [],
    templateUrl: './about-me.html',
    styleUrl: './about-me.scss'
})
export class AboutMe {

    /* Language */

    private languageService = inject(Language);

    translations = this.languageService.translations;


    /* Profile Image */

    profileImage = '';


    /* About Items */

    aboutItems = computed(() => [
        {
            icon: 'assets/icons/about-me/location_on.svg',
            text: this.translations().aboutMe.location
        },
        {
            icon: 'assets/icons/about-me/cognition.svg',
            text: this.translations().aboutMe.cognition
        },
        {
            icon: 'assets/icons/about-me/quality.svg',
            text: this.translations().aboutMe.quality
        }
    ]);
}