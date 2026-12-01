import { Component } from '@angular/core';

@Component({
    selector: 'app-testimonials',
    imports: [],
    templateUrl: './testimonials.html',
    styleUrl: './testimonials.scss'
})
export class Testimonials {
    activeIndex = 0;

    testimonials = [
        {
            id: 1,
            name: 'Team Partner 1',
            role: 'Frontend Developer',
            text: 'Working together was a great experience. He is a reliable team member who approaches challenges with motivation and a solution-oriented mindset.'
        },
        {
            id: 2,
            name: 'Team Partner 2',
            role: 'Frontend Developer',
            text: 'He brings dedication and creativity to every project. His willingness to learn and support the team makes collaboration enjoyable and productive.'
        },
        {
            id: 3,
            name: 'Team Partner 3',
            role: 'Frontend Developer',
            text: 'He communicates clearly, works independently and always pays attention to the quality of his work. I enjoyed working with him.'
        }
    ];

    // Show previous testimonial
    previousTestimonial(): void {
        this.activeIndex =
            (this.activeIndex - 1 + this.testimonials.length)
            % this.testimonials.length;
    }

    // Show next testimonial
    nextTestimonial(): void {
        this.activeIndex =
            (this.activeIndex + 1)
            % this.testimonials.length;
    }

    // Select testimonial
    selectTestimonial(index: number): void {
        this.activeIndex = index;
    }

    // Get card position
    getPosition(index: number): string {
        const length = this.testimonials.length;

        if (index === this.activeIndex) {
            return 'active';
        }

        if (index === (this.activeIndex - 1 + length) % length) {
            return 'previous';
        }

        if (index === (this.activeIndex + 1) % length) {
            return 'next';
        }

        return 'hidden';
    }
}