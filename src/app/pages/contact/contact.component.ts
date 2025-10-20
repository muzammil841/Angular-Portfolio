import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
// export class ContactComponent implements OnInit {
//   contactForm!: FormGroup;
//   isSending = false;
//   successMessage = '';

//   constructor(private fb: FormBuilder, private http: HttpClient) {}

//   ngOnInit(): void {
//     this.contactForm = this.fb.group({
//       name: ['', Validators.required],
//       email: ['', [Validators.required, Validators.email]],
//       message: ['', Validators.required],
//     });
//   }

//   onSubmit(): void {
//     if (this.contactForm.invalid) return;

//     this.isSending = true;
//     const formData = this.contactForm.value;

//     // Example POST (you can change to your API)
//     this.http.post('https://jsonplaceholder.typicode.com/posts', formData)
//       .subscribe({
//         next: () => {
//           this.successMessage = 'Message sent successfully!';
//           this.contactForm.reset();
//           this.isSending = false;
//         },
//         error: () => {
//           this.successMessage = 'Failed to send message.';
//           this.isSending = false;
//         }
//       });
//   }
// }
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

    // emailjs.send(
    //   'service_tp8ham9',   
    //   'template_fcjsozq',  
    //   {
    //     from_name: this.formData.name,
    //     from_email: this.formData.email,
    //     message: this.formData.message
    //   },
    //   'tCCcs2pxUswDiql1P' 
    // )
    // .then(() => {
    //   this.isSending = false;
    //   this.successMessage = '✅ Message sent successfully!';
    //   this.formData = { name: '', email: '', message: '' };
    //   contactForm.resetForm();
    // }, (error) => {
    //   this.isSending = false;
    //   this.errorMessage = '❌ Failed to send message. Please try again.';
    //   console.error('EmailJS Error:', error);
    // });
  }
}
