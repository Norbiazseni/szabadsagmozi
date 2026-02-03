import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface TicketType {
  name: string;
  description: string;
  price: string;
}

@Component({
  selector: 'app-jegyarak',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './jegyarak.html',
  styleUrl: './jegyarak.css'
})
export class Jegyarak {
  ticketTypes: TicketType[] = [
    {
      name: '2D Kedvezményes',
      description: 'Gyermek (7 éves korig), diák és nyugdíjasok részére csak igazolvány felmutatásával.',
      price: '1 800 Ft'
    },
    {
      name: '2D Teljes árú',
      description: 'Teljes árú jegy',
      price: '2 000 Ft'
    },
    {
      name: '3D Kedvezményes',
      description: 'Gyermek (7 éves korig), diák és nyugdíjasok részére csak igazolvány felmutatásával 3D előadások esetén.',
      price: '2 000 Ft'
    },
    {
      name: '3D Teljes árú',
      description: 'Teljes árú jegy 3D előadások esetén.',
      price: '2 200 Ft'
    },
    {
      name: 'Ajándék mozijegy',
      description: 'Ajándék mozijegy vásárlása a jegypénztárban lehetséges. Beváltani a jegypénztárban lehet vagy online foglalás esetén, online jegy vásárlásnál NEM lehetséges.',
      price: '2 200 Ft'
    }
  ];

  disclaimer = 'A közzétett árak változtatásának jogát fenntartjuk.';
}
