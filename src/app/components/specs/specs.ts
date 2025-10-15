import { Component } from '@angular/core';

@Component({
  selector: 'app-specs',
  standalone: true,
  imports: [],
  templateUrl: './specs.html',
  styleUrl: './specs.scss'
})
export class SpecsComponent {
  specs = [
    { label: 'Driver', value: '40mm neodimio' },
    { label: 'Respuesta de frecuencia', value: '20Hz - 20kHz' },
    { label: 'Impedancia', value: '32 Ohm' },
    { label: 'Bluetooth', value: 'v5.0' },
    { label: 'Alcance', value: 'Hasta 10m' },
    { label: 'Batería', value: '40 horas' },
    { label: 'Tiempo de carga', value: '2.5 horas' },
    { label: 'Peso', value: '250g' }
  ];
}

