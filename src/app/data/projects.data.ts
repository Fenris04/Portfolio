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
        description: 'Task manager inspired by the Kanban system. Create and organize tasks using drag and drop functions, assign users and categories.',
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
        description: 'An underwater adventure game based on object-oriented programming. Help Sharkie explore the ocean, collect coins and poison bottles, and defeat enemies.',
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
        description: 'An interactive application based on the PokéAPI that displays information about different Pokémon.',
        image: '',
        githubUrl: '',
        liveUrl: ''
    }
];