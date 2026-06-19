import { AfterViewInit, Component, ElementRef, inject, signal, ViewChild } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Hero } from '../hero/hero';
import { About } from '../about/about';
import { Project } from '../project/project';
import { Skill } from '../skill/skill';
import { Contact } from '../contact/contact';
import { ModalService } from '../modal-service';
import { LucideAngularModule, X } from 'lucide-angular';
import lightGallery from 'lightgallery';
import lgZoom from 'lightgallery/plugins/zoom';
@Component({
  selector: 'app-home',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, Hero, About, Project, Skill,Contact,LucideAngularModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements AfterViewInit {
  // dataService = inject(DataService)
  tommy: any[] = [];
  modalService=inject(ModalService)
  x=X
  ngOnInit() {
    // this.dataService.getDta()
    // this.tommy = this.dataService.iwatches()
    // console.log(this.tommy);


  }


  @ViewChild('galleryContainer')
galleryContainer!: ElementRef;

ngAfterViewInit() {

  lightGallery(
    this.galleryContainer.nativeElement,
    {
      plugins: [lgZoom],
      speed: 500
    }
  );

}

  isOpen = signal(false)
  toggle() {
    this.isOpen.update((isOpen) => !isOpen);

  }
  changeOpen() {
    this.isOpen.update((isOpen) => !isOpen);
  }
  // ngAfterViewInit() {
  //   const swiper = new Swiper('.swiper', {
  //     modules: [Navigation, Pagination, Autoplay],
  //     direction: 'horizontal',
  //     loop: false,
  //     slidesPerView: 1,
  //     spaceBetween: 10,

  //     pagination: {
  //       el: '.swiper-pagination',
  //       clickable: true,
  //     },
  //     autoplay: {
  //       delay: 2500,
  //       disableOnInteraction: false,
  //     },
  //     // navigation: {
  //     //     nextEl: '.swiper-button-next',
  //     //     prevEl: '.swiper-button-prev',
  //     // },
  //   });

  // }
}
