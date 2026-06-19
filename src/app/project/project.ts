import { Component } from '@angular/core';
import { Image, Monitor, Palette } from 'lucide-angular';
import { LucideAngularModule } from 'lucide-angular/src/icons';

@Component({
  selector: 'app-project',
  imports: [LucideAngularModule],
  templateUrl: './project.html',
  styleUrl: './project.css',
})
export class Project {
palette= Palette
monitor=Monitor
image=Image
}
