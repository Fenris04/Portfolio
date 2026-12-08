import { Component, inject, computed } from '@angular/core';
import { Language } from '../../services/language';

@Component({
    selector: 'app-testimonials',
    imports: [],
    templateUrl: './testimonials.html',
    styleUrl: './testimonials.scss'
})
export class Testimonials {

    /* Language */

    private languageService = inject(Language);

    translations = this.languageService.translations;


    /* Testimonials */

    activeIndex = 0;

    testimonials = computed(() => {
        return this.translations().testimonials.items;
    });


    /* Show Previous Testimonial */

    previousTestimonial(): void {
        this.activeIndex =
            (this.activeIndex - 1 + this.testimonials().length)
            % this.testimonials().length;
    }


    /* Show Next Testimonial */

    nextTestimonial(): void {
        this.activeIndex =
            (this.activeIndex + 1)
            % this.testimonials().length;
    }


    /* Select Testimonial */

    selectTestimonial(index: number): void {
        this.activeIndex = index;
    }


    /* Get Card Position */

    getPosition(index: number): string {
        const length = this.testimonials().length;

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