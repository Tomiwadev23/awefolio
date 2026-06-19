import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ModalService } from '../modal-service';
import { LucideAngularModule, X } from 'lucide-angular';

@Component({
  selector: 'app-skill',
  imports: [LucideAngularModule],
  templateUrl: './skill.html',
  styleUrl: './skill.css',
})
export class Skill {
  router=inject(Router)
  modalService=inject(ModalService)
  x=X
  slides = [
    {
      id: '0',
      name: 'UI/UX',
      about: 'From wireframes to polished Figma prototypes. Intuitive, visually compelling interfaces that  convert visitors into users and put usability first ',
      image: 'https://res.cloudinary.com/dfeivx6bf/image/upload/angular_2_rt6nmo'
    },
       {
      id: '1',
      name: 'UI/UX',
      about: 'From wireframes to polished Figma prototypes. Intuitive, visually compelling interfaces that  convert visitors into users and put usability first ',
      image: 'https://res.cloudinary.com/dfeivx6bf/image/upload/v1780652896/new_book_ow9sgf.png'
    },
       {
      id: '2',
      name: 'UI/UX',
      about: 'From wireframes to polished Figma prototypes. Intuitive, visually compelling interfaces that  convert visitors into users and put usability first ',
      image: 'https://res.cloudinary.com/dfeivx6bf/image/upload/angular_2_rt6nmo'
    }
  ]
  goToPicture(){
    this.router.navigate([''])
  }
}
