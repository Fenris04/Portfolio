export type ProjectTranslationKey = 'join' | 'sharkie' | 'pokedex';

export interface Project {
    id: number;
    name: string;
    technologies: string[];
    translationKey: ProjectTranslationKey;
    image: string;
    githubUrl: string;
    liveUrl: string;
}