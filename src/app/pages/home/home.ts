import { Component } from '@angular/core';
import { Header } from '../../components/header/header';
import { Hero } from '../../components/hero/hero';
import { AboutMe } from '../../components/about-me/about-me';
import { SkillSet } from '../../components/skill-set/skill-set';
import { Projects } from '../../components/projects/projects';

@Component({
    selector: 'app-home',
    imports: [
        Header,
        Hero,
        AboutMe,
        SkillSet,
        Projects
    ],
    templateUrl: './home.html',
    styleUrl: './home.scss'
})
export class Home {

}