import { Injectable } from '@angular/core';
import emailjs from '@emailjs/browser';

@Injectable({
  providedIn: 'root',
})
export class Email {
    sendEmail(data: { name: string; email: string; message: string }) {
    return emailjs.send(
      'service_7v30its',
      'template_ta8729d',
      data,
      'AUHRwakxhDppjBKgH'
    );
  }
}
