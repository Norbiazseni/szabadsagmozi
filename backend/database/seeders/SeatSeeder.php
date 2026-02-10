<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Seat;

class SeatSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $room = 'Szabadság terem';

        // Létrehozzuk a székeket a kép alapján
        // 13 sor, de az első 3 sor üres (nincs szék)
        
        for ($row = 1; $row <= 13; $row++) {
            // Az első 3 sor üres
            if ($row <= 3) {
                continue;
            }

            // 4-8. sor: 12 székes sorok
            if ($row >= 4 && $row <= 8) {
                for ($seat = 1; $seat <= 12; $seat++) {
                    Seat::create([
                        'room' => $room,
                        'row_number' => $row,
                        'seat_number' => $seat,
                        'seat_type' => 'standard',
                        'is_available' => true,
                    ]);
                }
            }

            // 9. sor: speciális (8 normál + 2 foglalt + 1 mozgássérült kísérő + 1 mozgássérült)
            if ($row == 9) {
                // 1-8: normál székek
                for ($seat = 1; $seat <= 8; $seat++) {
                    Seat::create([
                        'room' => $room,
                        'row_number' => $row,
                        'seat_number' => $seat,
                        'seat_type' => 'standard',
                        'is_available' => true,
                    ]);
                }
                
                // 9-10: foglalt székek (nem elérhetőek)
                // Ezeket nem hozzuk létre vagy is_available = false
                
                // 11: mozgássérült kísérő szék (zöld)
                Seat::create([
                    'room' => $room,
                    'row_number' => $row,
                    'seat_number' => 11,
                    'seat_type' => 'companion',
                    'is_available' => true,
                ]);
                
                // 12: mozgássérült szék (kék)
                Seat::create([
                    'room' => $room,
                    'row_number' => $row,
                    'seat_number' => 12,
                    'seat_type' => 'wheelchair',
                    'is_available' => true,
                ]);
            }

            // 10-13. sor: 12 székes sorok
            if ($row >= 10 && $row <= 13) {
                for ($seat = 1; $seat <= 12; $seat++) {
                    Seat::create([
                        'room' => $room,
                        'row_number' => $row,
                        'seat_number' => $seat,
                        'seat_type' => 'standard',
                        'is_available' => true,
                    ]);
                }
            }
        }

        $this->command->info('Seats created successfully for ' . $room);
    }
}
