import {
    Component,
    input,
    output,
    HostListener,
    inject,
    computed
} from '@angular/core';
import { Project } from '../../models/project.model';
import { Language } from '../../services/language';

@Component({
    selector: 'app-project-overlay',
    imports: [],
    templateUrl: './project-overlay.html',
    styleUrl: './project-overlay.scss'
})
export class ProjectOverlay {

    /* Language */

    private languageService = inject(Language);

    translations = this.languageService.translations;


    /* Project */

    project = input.required<Project>();

    close = output<void>();
    next = output<void>();


    /* Project Description */

    projectDescription = computed(() => {
        return this.translations().projects.descriptions[
            this.project().translationKey
        ];
    });


    /* Technology Icons */

    technologyIcons: Record<string, string> = {
        'Angular': 'Angular.svg',
        'TypeScript': 'TypeScript.svg',
        'JavaScript': 'JavaScript.svg',
        'HTML': 'HTML.svg',
        'CSS': 'CSS.svg',
        'Firebase': 'Firebase.svg'
    };


    /* Get Project Number */

    get projectNumber(): string {
        return String(this.project().id).padStart(2, '0');
    }


    /* Get Technology Icon */

    getTechnologyIcon(technology: string): string {
        return this.technologyIcons[technology] || '';
    }


    /* Close Overlay */

    closeOverlay(): void {
        this.close.emit();
    }


    /* Open Next Project */

    nextProject(): void {
        this.next.emit();
    }


    /* Close With Escape Key */

    @HostListener('document:keydown.escape')
    onEscape(): void {
        this.closeOverlay();
    }
}