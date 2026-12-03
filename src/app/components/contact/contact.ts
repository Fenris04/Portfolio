import { Component, inject } from '@angular/core';
import {
    FormControl,
    FormGroup,
    ReactiveFormsModule,
    Validators
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
    selector: 'app-contact',
    imports: [ReactiveFormsModule, RouterLink],
    templateUrl: './contact.html',
    styleUrl: './contact.scss'
})
export class Contact {
    private http = inject(HttpClient);

    isSending = false;
    submitted = false;
    submitError = false;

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
        if (this.contactForm.invalid || this.isSending) {
            return;
        }

        this.isSending = true;
        this.resetFeedback();

        const formData = this.contactForm.getRawValue();

        const mailData = {
            name: formData.name.trim(),
            email: formData.email.trim(),
            message: formData.message.trim()
        };

        this.contactForm.disable();

        this.http.post<{ success: boolean }>(
            '/api/send-mail.php',
            mailData
        ).subscribe({
            next: response => {
                if (response.success) {
                    this.submitted = true;
                    this.contactForm.reset();
                } else {
                    this.submitError = true;
                }

                this.finishSending();
            },
            error: () => {
                this.submitError = true;
                this.finishSending();
            }
        });
    }

    // Finish mail request
    finishSending(): void {
        this.isSending = false;
        this.contactForm.enable();
    }

    // Reset submit feedback
    resetFeedback(): void {
        this.submitted = false;
        this.submitError = false;
    }
}