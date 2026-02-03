# Mozi Backend API Dokumentáció

## Base URL
```
http://127.0.0.1:8000/api
```

## Filmek (Films)

### 1. Összes film lekérése
**GET** `/api/films`

**Query paraméterek:**
- `is_premiere` (boolean, optional) - Csak premier filmek szűrése
- `genre` (string, optional) - Műfaj szerint szűrés

**Válasz példa:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Mesterséges kegyelem",
      "description": "Film leírása...",
      "director": "Rendező neve",
      "genre": "Thriller",
      "duration": 120,
      "age_rating": 16,
      "poster_image": "poster.jpg",
      "trailer_url": "https://...",
      "is_premiere": true,
      "is_active": true,
      "release_date": "2026-02-01",
      "screenings": [...]
    }
  ]
}
```

### 2. Egy film lekérése
**GET** `/api/films/{id}`

**Válasz:** Film adatok + aktív vetítések

### 3. Új film létrehozása
**POST** `/api/films`

**Request body:**
```json
{
  "title": "Film címe",
  "description": "Film leírása",
  "director": "Rendező",
  "genre": "Műfaj",
  "duration": 120,
  "age_rating": 12,
  "poster_image": "url",
  "trailer_url": "url",
  "is_premiere": false,
  "is_active": true,
  "release_date": "2026-02-10"
}
```

### 4. Film módosítása
**PUT/PATCH** `/api/films/{id}`

### 5. Film törlése
**DELETE** `/api/films/{id}`

---

## Vetítések (Screenings)

### 1. Összes vetítés lekérése
**GET** `/api/screenings`

**Query paraméterek:**
- `film_id` (integer, optional) - Adott film vetítései
- `date` (date, optional) - Adott napi vetítések (YYYY-MM-DD)
- `format` (string, optional) - Formátum szerinti szűrés (2D, 3D)

**Válasz példa:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "film_id": 1,
      "screening_time": "2026-02-05 17:00:00",
      "room": "1. terem",
      "format": "2D",
      "is_dubbed": false,
      "available_seats": 80,
      "total_seats": 100,
      "is_active": true,
      "film": {...}
    }
  ]
}
```

### 2. Egy vetítés lekérése
**GET** `/api/screenings/{id}`

### 3. Új vetítés létrehozása
**POST** `/api/screenings`

**Request body:**
```json
{
  "film_id": 1,
  "screening_time": "2026-02-10 19:00:00",
  "room": "1. terem",
  "format": "3D",
  "is_dubbed": false,
  "available_seats": 100,
  "total_seats": 100,
  "is_active": true
}
```

### 4. Vetítés módosítása
**PUT/PATCH** `/api/screenings/{id}`

### 5. Vetítés törlése
**DELETE** `/api/screenings/{id}`

---

## Jegytípusok (Ticket Types)

### 1. Összes jegytípus lekérése
**GET** `/api/ticket-types`

**Válasz példa:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "2D Kedvezményes",
      "description": "Gyermek (7 éves korig), diák és nyugdíjasok részére...",
      "price_2d": 1800,
      "price_3d": null,
      "is_active": true
    },
    {
      "id": 2,
      "name": "2D Teljes árú",
      "description": "Teljes árú jegy",
      "price_2d": 2000,
      "price_3d": null,
      "is_active": true
    },
    {
      "id": 3,
      "name": "3D Kedvezményes",
      "description": "Gyermek (7 éves korig), diák és nyugdíjasok részére 3D előadások esetén.",
      "price_2d": null,
      "price_3d": 2000,
      "is_active": true
    }
  ]
}
```

### 2. Egy jegytípus lekérése
**GET** `/api/ticket-types/{id}`

### 3. Új jegytípus létrehozása
**POST** `/api/ticket-types`

### 4. Jegytípus módosítása
**PUT/PATCH** `/api/ticket-types/{id}`

### 5. Jegytípus törlése
**DELETE** `/api/ticket-types/{id}`

---

## Foglalások (Bookings)

### 1. Összes foglalás lekérése
**GET** `/api/bookings`

**Query paraméterek:**
- `screening_id` (integer, optional) - Adott vetítés foglalásai
- `status` (string, optional) - Státusz szerinti szűrés (pending, confirmed, cancelled)

**Válasz példa:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "screening_id": 1,
      "ticket_type_id": 2,
      "customer_name": "Kovács János",
      "customer_email": "kovacs@example.com",
      "customer_phone": "+36201234567",
      "quantity": 2,
      "total_price": 4000,
      "booking_reference": "MOZI-ABC123",
      "status": "confirmed",
      "confirmed_at": "2026-02-03 10:30:00",
      "screening": {...},
      "ticket_type": {...}
    }
  ]
}
```

### 2. Foglalás lekérése referencia alapján
**GET** `/api/bookings/reference/{reference}`

**Példa:** `/api/bookings/reference/MOZI-ABC123`

### 3. Új foglalás létrehozása
**POST** `/api/bookings`

**Request body:**
```json
{
  "screening_id": 1,
  "ticket_type_id": 2,
  "customer_name": "Kovács János",
  "customer_email": "kovacs@example.com",
  "customer_phone": "+36201234567",
  "quantity": 2
}
```

**Válasz:** A rendszer automatikusan kiszámítja a `total_price`-t és generál egy egyedi `booking_reference`-t.

### 4. Foglalás módosítása (státusz változtatás)
**PUT/PATCH** `/api/bookings/{id}`

**Request body példa:**
```json
{
  "status": "confirmed"
}
```

### 5. Foglalás törlése
**DELETE** `/api/bookings/{id}`

---

## Terembérlés (Room Rentals)

### 1. Összes terembérlési kérelem lekérése
**GET** `/api/room-rentals`

**Query paraméterek:**
- `status` (string, optional) - Státusz szerinti szűrés

**Válasz példa:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "customer_name": "Nagy Péter",
      "customer_email": "nagy@example.com",
      "customer_phone": "+36201234567",
      "event_description": "Céges rendezvény",
      "preferred_date": "2026-03-15",
      "status": "pending",
      "admin_notes": null,
      "created_at": "2026-02-03 10:00:00"
    }
  ]
}
```

### 2. Egy terembérlési kérelem lekérése
**GET** `/api/room-rentals/{id}`

### 3. Új terembérlési kérelem létrehozása
**POST** `/api/room-rentals`

**Request body:**
```json
{
  "customer_name": "Nagy Péter",
  "customer_email": "nagy@example.com",
  "customer_phone": "+36201234567",
  "event_description": "Céges rendezvény, kb. 50 fő",
  "preferred_date": "2026-03-15"
}
```

### 4. Terembérlési kérelem módosítása
**PUT/PATCH** `/api/room-rentals/{id}`

**Request body példa:**
```json
{
  "status": "confirmed",
  "admin_notes": "Visszahívtam, időpont egyeztetett."
}
```

### 5. Terembérlési kérelem törlése
**DELETE** `/api/room-rentals/{id}`

---

## Health Check

### Státusz ellenőrzés
**GET** `/api/health`

**Válasz:**
```json
{
  "status": "ok",
  "timestamp": "2026-02-03T12:30:45.000000Z"
}
```

---

## Hibakezelés

Minden endpoint JSON választ ad. Hiba esetén:

```json
{
  "success": false,
  "errors": {
    "field_name": ["Hibaüzenet"]
  }
}
```

**HTTP státusz kódok:**
- 200: Sikeres művelet
- 201: Sikeres létrehozás
- 422: Validációs hiba
- 404: Nem található
- 500: Szerver hiba

---

## Székek (Seats) - Székválasztó Rendszer

### 1. Székek lekérése egy vetítéshez
**GET** `/api/seats/screening/{screeningId}`

**Válasz példa:**
```json
{
  "success": true,
  "data": {
    "screening_id": 1,
    "room": "Szabadság terem",
    "seats_by_row": {
      "4": [
        {
          "id": 1,
          "room": "Szabadság terem",
          "row_number": 4,
          "seat_number": 1,
          "seat_type": "standard",
          "is_booked": false
        }
      ]
    },
    "seats": [...]
  }
}
```

**Seat types:**
- `standard` - Normál szék (zöld ha szabad, piros ha foglalt, szürke ha nem elérhető)
- `wheelchair` - Mozgássérült szék (kék)
- `companion` - Mozgássérült kísérő szék (zöld)

### 2. Csak szabad székek lekérése
**GET** `/api/seats/available/{screeningId}`

**Válasz:** Csak a még nem foglalt székek listája

### 3. Székek lefoglalása
**POST** `/api/seats/book`

**Request body:**
```json
{
  "screening_id": 1,
  "booking_id": 5,
  "seat_ids": [12, 13, 14]
}
```

**Válasz:**
```json
{
  "success": true,
  "message": "Seats booked successfully",
  "data": [...]
}
```

**Hibák:**
- Ha valamelyik szék már foglalt: `422 Unprocessable Entity`

---

## Adatbázis táblák

### films
- Filmek adatai (cím, leírás, rendező, műfaj, hossz, korhatár, poszter, trailer, premier státusz)

### screenings
- Vetítések (film_id, időpont, terem, formátum, szinkron, férőhelyek)

### ticket_types
- Jegytípusok (név, leírás, 2D ár, 3D ár)

### bookings
- Foglalások (vetítés, jegytípus, ügyfél adatok, mennyiség, ár, referencia, státusz)

### room_rentals
- Terembérlési kérelmek (ügyfél adatok, rendezvény leírás, kívánt dátum, státusz, admin jegyzetek)

### seats
- Székek (terem, sor száma, szék száma, típus, elérhető-e)

### seat_bookings
- Lefoglalt székek (foglalás ID, szék ID, vetítés ID)

---

## CORS Beállítások

Ha a frontend más domainről vagy portról fut, akkor szükséges lehet a CORS beállítások módosítása a `config/cors.php` fájlban vagy middleware hozzáadása.

## Tesztelés

### API tesztelés cURL-lel:

```bash
# Filmek lekérése
curl http://127.0.0.1:8000/api/films

# Jegytípusok lekérése
curl http://127.0.0.1:8000/api/ticket-types

# Új foglalás létrehozása
curl -X POST http://127.0.0.1:8000/api/bookings \
  -H "Content-Type: application/json" \
  -d '{"screening_id":1,"ticket_type_id":2,"customer_name":"Teszt Elek","customer_email":"test@test.hu","quantity":2}'
```
