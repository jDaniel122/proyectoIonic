import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { PhotoService } from '../services/photo';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [IonicModule, CommonModule],
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage {
  photos: any[] = [];

  constructor(public photoService: PhotoService) {}

  async addPhotoToGallery() {
    const newPhoto = await this.photoService.addNewToGallery();
    this.photos.unshift(newPhoto);
  }

  async ionViewWillEnter() {
    this.photos = await this.photoService.loadSaved();
  }
}