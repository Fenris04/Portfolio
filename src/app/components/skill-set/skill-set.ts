import { Component, inject } from '@angular/core';
import { Language } from '../../services/language';

@Component({
    selector: 'app-skill-set',
    imports: [],
    templateUrl: './skill-set.html',
    styleUrl: './skill-set.scss'
})
export class SkillSet {

    /* Language */

    private languageService = inject(Language);

    translations = this.languageService.translations;


    /* Skills */

    skills = [
        { name: 'HTML', icon: 'HTML.svg' },
        { name: 'CSS', icon: 'CSS.svg' },
        { name: 'JavaScript', icon: 'JavaScript.svg' },
        { name: 'Material Design', icon: 'MaterialDesign.svg' },
        { name: 'TypeScript', icon: 'TypeScript.svg' },
        { name: 'Angular', icon: 'Angular.svg' },
        { name: 'Firebase', icon: 'Firebase.svg' },
        { name: 'Git', icon: 'Git.svg' },
        { name: 'REST-API', icon: 'Rest-Api.svg' },
        { name: 'Scrum', icon: 'Scrum.svg' }
    ];


    /* Learning Skills */

    learningSkills = [
        { name: 'Python', icon: 'python-original.svg' },
        { name: 'Linux', icon: 'linux-original.svg' }
    ];

}