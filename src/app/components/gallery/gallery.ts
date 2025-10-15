import { Component } from '@angular/core';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [],
  templateUrl: './gallery.html',
  styleUrl: './gallery.scss'
})
export class GalleryComponent {
  images = [
    { alt: 'Vista frontal', color: '#000' },
    { alt: 'Vista lateral', color: '#333' },
    { alt: 'Detalles', color: '#00C853' },
    { alt: 'Estuche', color: '#666' }
  ];
}

