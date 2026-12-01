import { Component } from '@angular/core';
import { Header } from '../../components/header/header';
import { Hero } from '../../components/hero/hero';
import { AboutMe } from '../../components/about-me/about-me';
import { SkillSet } from '../../components/skill-set/skill-set';

@Component({
    selector: 'app-home',
    imports: [
        Header,
        Hero,
        AboutMe,
        SkillSet
    ],
    templateUrl: './home.html',
    styleUrl: './home.scss'
})
export class Home {

}