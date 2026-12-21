# Proposed database

| Table | Main fields | Relationships |
| --- | --- | --- |
| users | ID, full name, WhatsApp number, preferred position, age, city, neighborhood, unique email, password hash, role, optional ban time | One user can have many reservations. An admin can create many matches. |
| pitches | ID, name, address, optional map URL | One pitch can host many matches. |
| matches | ID, pitch ID, creator ID, kickoff time, duration in minutes, price, currency, player capacity, status | Each match belongs to one pitch and one creator and can have many reservations. |
| reservations | ID, user ID, match ID, status, server-confirmed reservation time (UTC), optional cancellation time | Each reservation belongs to one player and one match. |

Foreign keys connect related records. For example, each reservation's match ID points to an existing match. A unique constraint on user ID and match ID prevents duplicate records for the same pair. A player who cancels and later rebooks reactivates that reservation with a fresh confirmation time and clears the cancellation time.

Count active reservations to display confirmed players, and subtract that count from capacity for bookable matches. A cancelled match remains in reservation history and cannot accept new bookings. Store kickoff timestamps in UTC and display them in the configured local timezone. Use a fixed-point database type for prices to preserve decimal values.
