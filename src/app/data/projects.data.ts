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
        image: '',
        githubUrl: 'https://github.com/Fenris04/Join',
        liveUrl: ''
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
        image: '',
        githubUrl: 'https://github.com/Fenris04/Sharkie',
        liveUrl: ''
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
        image: '',
        githubUrl: 'https://github.com/Fenris04/Pokedex',
        liveUrl: ''
    }
];