import { Component, inject } from '@angular/core';
import {
    FormControl,
    FormGroup,
    ReactiveFormsModule,
    Validators
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Language } from '../../services/language';

@Component({
    selector: 'app-contact',
    imports: [ReactiveFormsModule, RouterLink],
    templateUrl: './contact.html',
    styleUrl: './contact.scss'
})
export class Contact {

    /* Language */

    private languageService = inject(Language);

    translations = this.languageService.translations;


    /* HTTP Client */

    private http = inject(HttpClient);


    /* Form Status */

    isSending = false;
    submitted = false;
    submitError = false;


    /* Contact Form */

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


    /* Check Field Validation */

    isInvalid(field: 'name' | 'email' | 'message'): boolean {
        const control = this.contactForm.controls[field];

        return control.invalid && control.touched;
    }


    /* Get Email Error */

    getEmailError(): string {
        const email = this.contactForm.controls.email;

        if (email.hasError('required')) {
            return this.translations().contact.emailRequired;
        }

        return this.translations().contact.emailInvalid;
    }


    /* Submit Contact Form */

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


    /* Finish Mail Request */

    finishSending(): void {
        this.isSending = false;
        this.contactForm.enable();
    }


    /* Reset Submit Feedback */

    resetFeedback(): void {
        this.submitted = false;
        this.submitError = false;
    }
}