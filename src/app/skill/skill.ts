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
  router = inject(Router)
  modalService = inject(ModalService)
  x = X
  slides = [
    {
      id: '0',
      name: 'Promo Flyer',
      about: 'A promotional flyer designed for Awecon’s apartment rental service, highlighting luxury, comfort, and a premium living experience. The design encourages viewers to book an apartment and enjoy a comfortable stay. ',
      image: 'https://res.cloudinary.com/dfeivx6bf/image/upload/promo_flyer_q89xbi'
    },
    {
      id: '1',
      name: 'Package details',
      about: 'A product-focused promotional design showcasing a range of electrical appliances, including inverters, fans, washing machines, and microwaves. The layout presents the available packages and product details in a clear and appealing way for customers. ',
      image: 'https://res.cloudinary.com/dfeivx6bf/image/upload/v1780652896/package_details_svxy4g'
    },
    {
      id: '2',
      name: 'Eid Mubarak Flyer',
      about: 'A festive Eid Mubarak flyer created to celebrate the spirit of Eid with a warm and elegant visual design. The composition combines festive elements and welcoming typography to convey joy, peace, and celebration. ',
      image: 'https://res.cloudinary.com/dfeivx6bf/image/upload/Eid_mubarak_wafzfq'
    },
    {
      id: '3',
      name: 'Birthday Poster',
      about: 'A vibrant birthday poster designed to celebrate a special occasion with a festive and visually engaging composition. The design combines celebratory elements, bold typography, and an inviting layout to create a memorable birthday greeting.',
      image: 'https://res.cloudinary.com/dfeivx6bf/image/upload/birthday_x6vqth'
    }
    ,
    {
      id: '4',
      name: 'Price list',
      about: 'A clean and informative price list designed for a photography and gele rental service. The layout clearly presents the available packages and pricing while maintaining an elegant and professional visual appeal.',
      image: 'https://res.cloudinary.com/dfeivx6bf/image/upload/pl_pqol6a'
    },
    {
      id: '5',
      name: 'Matchday poster',
      about: 'A dynamic match-day poster designed for the highly anticipated clash between Manchester United and Manchester City. The design brings together both clubs’ identities with bold visuals and typography to build excitement around the rivalry.',
      image: 'https://res.cloudinary.com/dfeivx6bf/image/upload/md1_rvtu8b'
    },
    {
      id: '6',
      name: 'New Month poster ',
      about: 'A vibrant new month poster designed to welcome the month with a fresh and positive message. The composition uses uplifting visuals and clean typography to create an engaging and celebratory design.',
      image: 'https://res.cloudinary.com/dfeivx6bf/image/upload/NM_ppsflf'
    },   {
      id: '7',
      name: '#MUNTOT ',
      about: 'A football fixture graphic capturing the upcoming battle between Manchester United and Tottenham Hotspur. The composition uses striking team imagery and a strong visual hierarchy to create anticipation and highlight the competitive spirit of the match.',
      image: 'https://res.cloudinary.com/dfeivx6bf/image/upload/muntot_oqlyef'
    }
  ]
  goToPicture() {
    this.router.navigate([''])
  }
}
