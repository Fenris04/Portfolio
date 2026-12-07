import { Project } from '../models/project.model';

export const PROJECTS: Project[] = [
    {
        id: 1,
        name: 'Join',
        technologies: [
            'Angular',
            'TypeScript',
            'HTML',
            'CSS',
            'Firebase'
        ],
        translationKey: 'join',
        image: '',
        githubUrl: '',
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
        githubUrl: '',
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
        githubUrl: '',
        liveUrl: ''
    }
];