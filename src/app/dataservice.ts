import { Inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { DOCUMENT } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class Dataservice {
     constructor(@Inject(DOCUMENT) private document: Document,private router: Router) {}

  scrollTo(elementId: string): void {
      this.router.navigate([], { fragment: elementId }).then(() => {
    const element = this.document.getElementById(elementId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
      });
  }
}
