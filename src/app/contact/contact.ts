import { Component, HostListener } from '@angular/core';
import { Mail, MapPin, Phone, Pin } from 'lucide-angular';
import { LucideAngularModule } from 'lucide-angular/src/icons';
import { Email } from '../email';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [LucideAngularModule,CommonModule,FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  name = '';
  email = '';
  message = '';
  loading = false;
  success = false;
  constructor(private emailService: Email) {}

    send() {
    this.loading = true;
  console.log('FORM DATA:', this.name, this.email, this.message);

    this.emailService.sendEmail({
      name: this.name,
      email: this.email,
      message: this.message
      
      
    }
    
  )
    .then(() => {
      this.success = true;
      this.loading = false;

      // reset form
      this.name = '';
      this.email = '';
      this.message = '';
      
    },
  )
    .catch(err => {
      console.error(err);
      this.loading = false;
    });

  }


  mail=Mail
  phone=Phone
  pin=MapPin
  // locationIcon = MapPin
    @HostListener('window:scroll', [])
  onScroll() {
    this.checkReveal();
  }

  private checkReveal() {
    const reveals = document.querySelectorAll('.al',);
    const windowHeight = window.innerHeight;

    reveals.forEach((el: Element) => {
    const rect = el.getBoundingClientRect();

    // if element enters viewport
    if (rect.top < windowHeight - 100) {
      el.classList.add('active');
    } else {
      // optional: remove when it leaves
      el.classList.remove('active');
    }
  });
  }
}
