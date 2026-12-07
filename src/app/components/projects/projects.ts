import { Component, OnDestroy, inject } from '@angular/core';
import { Project } from '../../models/project.model';
import { PROJECTS } from '../../data/projects.data';
import { ProjectOverlay } from '../project-overlay/project-overlay';
import { Language } from '../../services/language';

@Component({
    selector: 'app-projects',
    imports: [ProjectOverlay],
    templateUrl: './projects.html',
    styleUrl: './projects.scss'
})
export class Projects implements OnDestroy {

    /* Language */

    private languageService = inject(Language);

    translations = this.languageService.translations;


    /* Projects */

    projects = PROJECTS;

    hoveredProject: Project | null = null;
    selectedProject: Project | null = null;


    /* Show Project Preview */

    showPreview(project: Project): void {
        this.hoveredProject = project;
    }


    /* Hide Project Preview */

    hidePreview(): void {
        this.hoveredProject = null;
    }


    /* Open Project Overlay */

    openProject(project: Project): void {
        this.selectedProject = project;
        this.hoveredProject = null;
        document.body.classList.add('overlay-open');
    }


    /* Close Project Overlay */

    closeProject(): void {
        this.selectedProject = null;
        document.body.classList.remove('overlay-open');
    }


    /* Open Next Project */

    nextProject(): void {
        if (!this.selectedProject) {
            return;
        }

        const currentIndex = this.projects.findIndex(
            project => project.id === this.selectedProject?.id
        );

        const nextIndex = (currentIndex + 1) % this.projects.length;

        this.selectedProject = this.projects[nextIndex];
    }


    /* Reset Scroll Lock */

    ngOnDestroy(): void {
        document.body.classList.remove('overlay-open');
    }
}