import { Component } from '@angular/core';
import { Header } from '../../components/header/header';
import { Hero } from '../../components/hero/hero';
import { AboutMe } from '../../components/about-me/about-me';

@Component({
    selector: 'app-home',
    imports: [
        Header,
        Hero,
        AboutMe
    ],
    templateUrl: './home.html',
    styleUrl: './home.scss'
})
export class Home {

}