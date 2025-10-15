import { Component } from '@angular/core';

@Component({
  selector: 'app-features',
  standalone: true,
  imports: [],
  templateUrl: './features.html',
  styleUrl: './features.scss'
})
export class FeaturesComponent {
  features = [
    { icon: '🎧', title: 'Audio Premium', desc: 'Drivers de 40mm con respuesta de frecuencia superior' },
    { icon: '🔇', title: 'Cancelación de Ruido', desc: 'ANC activa que bloquea hasta 98% del ruido externo' },
    { icon: '🔋', title: '40h de Batería', desc: 'Reproducción continua sin interrupciones' },
    { icon: '📡', title: 'Bluetooth 5.0', desc: 'Conexión estable hasta 10 metros de distancia' }
  ];
}

