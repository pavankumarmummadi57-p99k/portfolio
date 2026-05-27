import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import emailjs from '@emailjs/browser';
@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
    sendEmail(form: any) {

    const templateParams = {
      from_name: form.name,
      from_email: form.email,
      message: form.message
    };

    emailjs.send(
      'service_vgl97a8',
      'template_mw9kffd',
      templateParams,
      'kx9BorlYQ2kQLmn7w'
    )
    .then(() => {
      alert('Message sent successfully 🚀');
    })
    .catch((error) => {
      console.log('EmailJS Error:', error);
      alert('Failed to send message ❌');
    });

  }


}
