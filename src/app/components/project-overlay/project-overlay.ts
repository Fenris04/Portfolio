import { Component, input, output, HostListener } from '@angular/core';
import { Project } from '../../models/project.model';

@Component({
    selector: 'app-project-overlay',
    imports: [],
    templateUrl: './project-overlay.html',
    styleUrl: './project-overlay.scss'
})
export class ProjectOverlay {
    project = input.required<Project>();

    close = output<void>();
    next = output<void>();

    technologyIcons: Record<string, string> = {
        'Angular': 'Angular.svg',
        'TypeScript': 'TypeScript.svg',
        'JavaScript': 'JavaScript.svg',
        'HTML': 'HTML.svg',
        'CSS': 'CSS.svg',
        'Firebase': 'Firebase.svg'
    };

    // Get project number
    get projectNumber(): string {
        return String(this.project().id).padStart(2, '0');
    }

    // Get technology icon
    getTechnologyIcon(technology: string): string {
        return this.technologyIcons[technology] || '';
    }

    // Close overlay
    closeOverlay(): void {
        this.close.emit();
    }

    // Open next project
    nextProject(): void {
        this.next.emit();
    }

    // Close with escape key
    @HostListener('document:keydown.escape')
    onEscape(): void {
        this.closeOverlay();
    }
}