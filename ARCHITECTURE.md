# Application architecture

React renders the public match pages, player account screens, and admin screens. TypeScript checks JavaScript code during development. Tailwind CSS handles styling and responsive layouts.

Laravel serves the application and receives requests from React on the same site. It owns session authentication, role checks, input validation, and booking rules. MySQL stores accounts, pitches, matches, and reservations. Docker provides the local development services. Git tracks project changes.

## Booking request

1. The player selects Reserve in React.
2. Laravel uses the session to identify the player and validates the request.
3. Inside a database transaction, Laravel locks the match row and checks player account status, publication status, kickoff time, duplicates, and capacity. Booking, cancellation, and admin changes that affect availability use the same match lock so they run in order for each match.
4. If a spot is available, Laravel records the reservation with a server-generated confirmation time in UTC, which is a common time reference. It commits the transaction before reporting success. If the match filled while another booking request waited, Laravel reports that it is full. React displays the result.

A transaction lets related database actions succeed together. The first successful transaction claims the final place. For nearly simultaneous clicks, the match lock determines which request the database processes first. The confirmation time records when the server confirmed the booking.

## Access rules

Laravel checks permissions on each protected operation. Players manage their own profiles and reservations. Admins manage pitches and matches and can see the booking information needed to organize a match. Public responses include aggregate player counts. Passwords are stored as hashes. Authenticated requests that change data will use Laravel's CSRF protection.

Only admins can search the player directory and ban player accounts. Laravel checks for a ban before granting access to signed-in player features, including requests from players who were already signed in before being banned.
