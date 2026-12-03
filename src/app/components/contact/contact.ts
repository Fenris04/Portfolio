import { Component } from '@angular/core';
import {
    FormControl,
    FormGroup,
    ReactiveFormsModule,
    Validators
} from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-contact',
    imports: [ReactiveFormsModule, RouterLink],
    templateUrl: './contact.html',
    styleUrl: './contact.scss'
})
export class Contact {
    submitted = false;

    contactForm = new FormGroup({
        name: new FormControl('', {
            nonNullable: true,
            validators: [
                Validators.required,
                Validators.pattern(/\S/)
            ]
        }),
        email: new FormControl('', {
            nonNullable: true,
            validators: [
                Validators.required,
                Validators.email
            ]
        }),
        message: new FormControl('', {
            nonNullable: true,
            validators: [
                Validators.required,
                Validators.pattern(/\S/)
            ]
        }),
        privacy: new FormControl(false, {
            nonNullable: true,
            validators: [Validators.requiredTrue]
        })
    });

    // Check field validation
    isInvalid(field: 'name' | 'email' | 'message'): boolean {
        const control = this.contactForm.controls[field];

        return control.invalid && control.touched;
    }

    // Get email error
    getEmailError(): string {
        const email = this.contactForm.controls.email;

        if (email.hasError('required')) {
            return 'Oops! Your email is required.';
        }

        return 'Please enter a valid email address.';
    }

    // Submit contact form
    onSubmit(): void {
        if (this.contactForm.invalid) {
            return;
        }

        this.submitted = true;
    }

    // Reset submit feedback
    resetFeedback(): void {
        this.submitted = false;
    }
}