import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ModalService {
  isModal = signal(false)
  selectedProject = signal<any>(null);

  openModal(project: any) {
    this.selectedProject.set(project);
    console.log('open modal');
    

    this.isModal.set(true)
    console.log(this.isModal());

  }
  closeModal(){
        this.isModal.set(false);

  }

}
