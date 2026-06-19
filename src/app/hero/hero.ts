import { AfterViewInit, Component, ElementRef, HostListener, ViewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ArrowRight, LucideAngularModule, Mail } from 'lucide-angular';
import Typed from 'typed.js';

@Component({
  selector: 'app-hero',
  imports: [RouterLink,LucideAngularModule],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero implements AfterViewInit {
arrow=ArrowRight
mail=Mail
  years = 0;
  projects = 0;
  collaborations = 0;
  technologies = 0;
  openSourceContributions = 0;
  @ViewChild ('counter') counter!:ElementRef;
 ngAfterViewInit() {
    const options = {
      strings: ["Awe Daniel"," A Graphic Designer", " A Tech Enthusiast"," A Figma Designer"],
      typeSpeed: 60,
      backSpeed: 40,
      loop: true,
    };
    new Typed('#typed-text', options);


          const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.animateCounter('years', 5, 2000);
            this.animateCounter('projects', 10, 2000);
            this.animateCounter('collaborations', 3, 2000);
            this.animateCounter('technologies', 10, 1000);
            this.animateCounter('openSourceContributions', 1, 1000);

            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 } // at least 30% visible
    );

    observer.observe(this.counter.nativeElement);
  }

  @HostListener('window:scroll', [])
  onScroll() {
    this.checkReveal();
  }

  animateCounter(property: 'projects' | 'years' | 'collaborations' | 'technologies' | 'openSourceContributions', target: number, duration: number) {
    let start = 0;
    const stepTime = Math.abs(Math.floor(duration / target));
    const timer = setInterval(() => {
      if (start < target) {
        start++;
        (this as any)[property] = start;
      } else {
        clearInterval(timer);
      }
    }, stepTime);
  }

  private checkReveal() {
    const reveals = document.querySelectorAll('.reveal',);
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
