import { Component } from '@angular/core';

@Component({
    selector: 'app-skill-set',
    imports: [],
    templateUrl: './skill-set.html',
    styleUrl: './skill-set.scss'
})
export class SkillSet {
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
}