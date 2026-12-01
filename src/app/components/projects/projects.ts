import { Component } from '@angular/core';
import { Project } from '../../models/project.model';
import { PROJECTS } from '../../data/projects.data';

@Component({
    selector: 'app-projects',
    imports: [],
    templateUrl: './projects.html',
    styleUrl: './projects.scss'
})
export class Projects {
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
    }

    // Close project overlay
    closeProject(): void {
        this.selectedProject = null;
    }
}