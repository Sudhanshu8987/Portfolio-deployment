import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EmailService } from '../../services/email.service';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {
  contactForm: FormGroup;
  submitted = false;
  successMessage = '';
  errorMessage = '';
  isSubmitting = false;

  constructor(private fb: FormBuilder, private emailService: EmailService) {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      subject: ['', [Validators.required]],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  get f() {
    return this.contactForm.controls;
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.contactForm.invalid) {
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';

    this.emailService.sendContactForm(this.contactForm.value)
      .then(
        (response) => {
          console.log('SUCCESS!', response.status, response.text);
          this.successMessage = 'Thank you! Your message has been sent successfully.';
          this.contactForm.reset();
          this.submitted = false;
          this.isSubmitting = false;

          setTimeout(() => {
            this.successMessage = '';
          }, 5000);
        },
        (error) => {
          console.error('FAILED...', error);
          this.errorMessage = 'Failed to send message. Please try again later or contact me directly via email.';
          this.isSubmitting = false;

          setTimeout(() => {
            this.errorMessage = '';
          }, 5000);
        }
      );
  }
}