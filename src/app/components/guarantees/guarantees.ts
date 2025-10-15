import { Component } from '@angular/core';

@Component({
  selector: 'app-guarantees',
  standalone: true,
  imports: [],
  templateUrl: './guarantees.html',
  styleUrl: './guarantees.scss'
})
export class GuaranteesComponent {
  guarantees = [
    { icon: '🚚', title: 'Envío Gratis', desc: 'En todos los pedidos. Recíbelo en 24-48h' },
    { icon: '↩️', title: 'Devoluciones Gratis', desc: '30 días para cambios y devoluciones' },
    { icon: '🛡️', title: 'Garantía 2 Años', desc: 'Cobertura total del fabricante' },
    { icon: '💳', title: 'Pago Seguro', desc: 'Encriptación SSL y múltiples métodos' }
  ];
}

