import { Component } from '@angular/core';

@Component({
  selector: 'app-reviews',
  standalone: true,
  imports: [],
  templateUrl: './reviews.html',
  styleUrl: './reviews.scss'
})
export class ReviewsComponent {
  reviews = [
    { name: 'Alejandro M.', rating: 5, text: 'La calidad de sonido es excepcional. Totalmente recomendados.', verified: true },
    { name: 'Sofia R.', rating: 5, text: 'Cómodos para usar todo el día. La cancelación de ruido funciona perfectamente.', verified: true },
    { name: 'Carlos P.', rating: 5, text: 'Mejor compra del año. El diseño es elegante y la batería dura muchísimo.', verified: true }
  ];
}

