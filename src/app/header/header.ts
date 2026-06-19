import { NgIf } from '@angular/common';
import { Component, HostListener, inject, signal } from '@angular/core';
import { Code, Folder, HomeIcon, LucideAngularModule, Mail, Menu, Moon, Palette, Phone, Sun, User, X } from 'lucide-angular';
import { Skill } from '../skill/skill';
import { Project } from '../project/project';
import { About } from '../about/about';
import { Router, RouterLink, RouterLinkActive, RouterOutlet,Scroll } from '@angular/router';
import { Home } from '../home/home';
import { Dataservice } from '../dataservice';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, RouterOutlet, About, Project, Skill, LucideAngularModule, NgIf],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {

  currentRoute: string = '';

  Phone = Phone;
  Moon = Moon;
  Menu = Menu;
  Mail = Mail;
  User = User;
  Folder = Folder;
  Code = Code;
  home = HomeIcon
  pallet=Palette
  X=X

  size = 32;

  isHidden = false;
  lastScroll = 0;

  icon = Moon;

  @HostListener('window:scroll', [])
  onScroll() {
    const current = window.scrollY;
    this.isHidden = current > this.lastScroll; // hide when scrolling down
    this.lastScroll = current;

  }
  constructor(private router: Router,private dataService:Dataservice) {
  }


  scrollToSection(section: string) {
    this.dataService.scrollTo(section);
  }
  //  scrollToSection(sectionId: string) {
  // document.getElementById(sectionId)?.scrollIntoView({ 
  //   behavior: 'smooth',
  //   block: 'start'
  // });



  ngOnInit() {
    // Track route changes



  }



  ngAfterViewInit() {



  }
  isOpen = signal(false)
  toggle() {
    this.isOpen.update((isOpen) => !isOpen);
    console.log(
      this.isOpen()
    );





  }
  pada() {
    this.isOpen.set(false)
    console.log('hoooo');

  }






  toggleTheme(): void {
    this.icon = this.icon === Moon ? Sun : Moon;
    // this.theme.toggleTheme();
  }


  // sabo(){
  //     this.isOpen.set(false)

  // }

  // isActive(route: string): boolean {
  //   return this.currentRoute === route;
  // }

  // goToAbout(){
  //   this.router.navigate(['aboutcart'])
  // }

}
