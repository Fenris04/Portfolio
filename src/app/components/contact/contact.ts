import { Component, inject } from '@angular/core';
import {
    AbstractControl,
    FormControl,
    FormGroup,
    ReactiveFormsModule,
    ValidationErrors,
    Validators
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Language } from '../../services/language';

type ContactField = 'name' | 'email' | 'message';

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


    /* Field Errors */

    fieldErrors: Record<ContactField, ValidationErrors | null> = {
        name: null,
        email: null,
        message: null
    };


    /* Contact Form */

    contactForm = new FormGroup({
        name: new FormControl('', {
            nonNullable: true,
            validators: [
                this.validateName
            ]
        }),
        email: new FormControl('', {
            nonNullable: true,
            validators: [
                Validators.required,
                Validators.email,
                Validators.pattern(/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/)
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


    /* Validate Name */

    private validateName(
        control: AbstractControl
    ): ValidationErrors | null {
        const name = control.value.trim();

        if (!name) {
            return { required: true };
        }

        if (Array.from(name).length < 3) {
            return { minlength: true };
        }

        return null;
    }


    /* Validate Field On Blur */

    validateField(field: ContactField): void {
        this.fieldErrors[field] =
            this.contactForm.controls[field].errors;
    }


    /* Check Field Validation */

    isInvalid(field: ContactField): boolean {
        return this.fieldErrors[field] !== null;
    }


    /* Get Name Error */

    getNameError(): string {
        if (this.fieldErrors.name?.['required']) {
            return this.translations().contact.nameError;
        }

        return this.translations().contact.nameLengthError;
    }


    /* Get Email Error */

    getEmailError(): string {
        if (this.fieldErrors.email?.['required']) {
            return this.translations().contact.emailRequired;
        }

        return this.translations().contact.emailInvalid;
    }


    /* Reset Field Errors */

    resetFieldErrors(): void {
        this.fieldErrors = {
            name: null,
            email: null,
            message: null
        };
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
                    this.resetFieldErrors();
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