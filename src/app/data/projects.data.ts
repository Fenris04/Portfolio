import { Project } from '../models/project.model';

export const PROJECTS: Project[] = [
    {
        id: 1,
        name: 'Join',
        technologies: [
            'HTML',
            'CSS',
            'JavaScript',
            'Firebase'
        ],
        translationKey: 'join',
        image: 'assets/images/projects/join.png',
        githubUrl: 'https://github.com/Fenris04/Join',
        liveUrl: 'https://join.marc-maehling.de'
    },
    {
        id: 2,
        name: 'Sharkie',
        technologies: [
            'JavaScript',
            'HTML',
            'CSS'
        ],
        translationKey: 'sharkie',
        image: 'assets/images/projects/sharkie.svg',
        githubUrl: 'https://github.com/Fenris04/Sharkie',
        liveUrl: 'https://sharkie.marc-maehling.de'
    },
    {
        id: 3,
        name: 'Pokédex',
        technologies: [
            'JavaScript',
            'HTML',
            'CSS',
            'REST-API'
        ],
        translationKey: 'pokedex',
        image: 'assets/images/projects/pokedex.png',
        githubUrl: 'https://github.com/Fenris04/Pokedex',
        liveUrl: 'https://pokedex.marc-maehling.de'
    }
];