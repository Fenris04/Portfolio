import { Component, OnDestroy } from '@angular/core';
import { Project } from '../../models/project.model';
import { PROJECTS } from '../../data/projects.data';
import { ProjectOverlay } from '../project-overlay/project-overlay';

@Component({
    selector: 'app-projects',
    imports: [ProjectOverlay],
    templateUrl: './projects.html',
    styleUrl: './projects.scss'
})
export class Projects implements OnDestroy {
    projects = PROJECTS;

    hoveredProject: Project | null = null;
    selectedProject: Project | null = null;

    // Show project preview
    showPreview(project: Project): void {
        this.hoveredProject = project;
    }

    // Hide project preview
    hidePreview(): void {
        this.hoveredProject = null;
    }

    // Open project overlay
    openProject(project: Project): void {
        this.selectedProject = project;
        this.hoveredProject = null;
        document.body.classList.add('overlay-open');
    }

    // Close project overlay
    closeProject(): void {
        this.selectedProject = null;
        document.body.classList.remove('overlay-open');
    }

    // Open next project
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

    // Reset scroll lock
    ngOnDestroy(): void {
        document.body.classList.remove('overlay-open');
    }
}