# Football match booking

Players can find organized football matches with open spots and reserve a place. The website owner supplies the matches and manages bookings.

## First release

| Role | Capabilities |
| --- | --- |
| Visitor | View upcoming published matches and their details. |
| Player | Register, sign in and out, browse matches, reserve an open spot, view My Matches, cancel before kickoff, and edit profile details. |
| Admin | View and search players, ban player accounts, manage pitches and matches, publish or cancel matches, and view rosters and booking contact details. |

Match details include the pitch name and address, optional map link, kickoff date and time, duration, price and currency, capacity, confirmed player count, and remaining places.

Registration asks for full name, WhatsApp number, preferred position, age, city, neighborhood, email, and password. Contact and profile details are private. Public registration grants the player role. Admin access is provisioned separately.

The initial booking rules allow one active reservation per player per match. Players can cancel before kickoff to release a spot. A player can rebook an eligible match if a spot is available and receives a new confirmation time. The first reservation successfully confirmed by the server takes the last spot. The server records the confirmation time.

The app displays the price and currency. All payments are arranged outside the app.

Banned players lose access to signed-in player features. The ban action records the ban on the account. How a ban affects existing reservations will be decided before implementing bans.

## Future features

- WhatsApp reminders.
- Waitlists.
- Player-created matches.

## Roadmap

| Phase | Tasks in order | Depends on |
| --- | --- | --- |
| Foundation | Record project baseline, initialize Git, scaffold Laravel and React with TypeScript, configure Tailwind, configure Docker services, verify MySQL connectivity. | Agreed stack and project goals |
| Database | Create migrations, define model relationships, seed sample pitches and matches. | Development database |
| Accounts | Add registration, sign-in and sign-out, profile editing, admin provisioning, server-side permissions, and admin player search and account management. | Users table |
| Matches | Build public match list and details, then add admin pitch and match management with publication and cancellation. | Match schema and admin permissions |
| Reservations | Add booking with capacity checks, My Matches, cancellation and rebooking, and admin rosters. | Player accounts and published matches |
| Release checks | Test access, privacy, player bans, duplicate bookings, two requests for the final spot, and cancellation. Check mobile layouts and keyboard navigation. | Main features |
| Deployment | Choose hosting, configure production environment and HTTPS, apply migrations, and verify core flows. | Release checks |

## Progress

- [x] Record the project baseline.
- [x] Revise the plan for admin player management, offline payments, and booking priority.
- [x] Initialize Git on the `main` branch.
- [x] Record the project documents in the first commit.
- [ ] Scaffold Laravel and React with TypeScript.
- [ ] Complete the remaining roadmap tasks in order.
