import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
// @ts-ignore
import emailjs from '@emailjs/browser';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {

  formData = {
    name: '',
    email: '',
    message: ''
  };

  isSending = false;
  successMessage = '';
  errorMessage = '';

  sendEmail(contactForm: NgForm) {
    if (contactForm.invalid) {
      this.errorMessage = '⚠️ Please fill all required fields correctly.';
      return;
    }

    this.isSending = true;
    this.successMessage = '';
    this.errorMessage = '';

    emailjs.send(
      'service_11pzx9o',    
      '__ejs-test-mail-service__',  
      {
        from_name: this.formData.name,
        from_email: this.formData.email,
        message: this.formData.message
      },
      'geNd3WsGlV8pJCEsP'    
    )
    .then(() => {
      this.isSending = false;
      this.successMessage = '✅ Message sent successfully!';
      this.formData = { name: '', email: '', message: '' };
      contactForm.resetForm();
    })
    .catch((error: any) => {
      this.isSending = false;
      this.errorMessage = '❌ Failed to send message. Please try again.';
      console.error('EmailJS Error:', error);
    });
  }
}
