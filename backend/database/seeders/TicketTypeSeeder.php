<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\TicketType;

class TicketTypeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $ticketTypes = [
            [
                'name' => '2D Kedvezményes',
                'description' => 'Gyermek (7 éves korig), diák és nyugdíjasok részére csak igazolvány felmutatásával.',
                'price_2d' => 1800,
                'price_3d' => null,
                'is_active' => true,
            ],
            [
                'name' => '2D Teljes árú',
                'description' => 'Teljes árú jegy',
                'price_2d' => 2000,
                'price_3d' => null,
                'is_active' => true,
            ],
            [
                'name' => '3D Kedvezményes',
                'description' => 'Gyermek (7 éves korig), diák és nyugdíjasok részére csak igazolvány felmutatásával 3D előadások esetén.',
                'price_2d' => null,
                'price_3d' => 2000,
                'is_active' => true,
            ],
            [
                'name' => '3D Teljes árú',
                'description' => 'Teljes árú jegy 3D előadások esetén',
                'price_2d' => null,
                'price_3d' => 2200,
                'is_active' => true,
            ],
            [
                'name' => 'Ajándék mozijegy',
                'description' => 'Ajándék mozijegy vásárlása a jegypenztárban lehetséges. Bevá ltani a jegypenztárban lehet vagy online foglalás esetén, online jegy vásárlásnál NEM lehetséges.',
                'price_2d' => 2200,
                'price_3d' => 2200,
                'is_active' => true,
            ],
        ];

        foreach ($ticketTypes as $ticketType) {
            TicketType::create($ticketType);
        }
    }
}
