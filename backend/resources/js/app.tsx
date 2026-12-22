import { createRoot } from 'react-dom/client';

function HomePage() {
    return (
        <main>
            <h1>Football Match Booking</h1>
        </main>
    );
}

const container = document.getElementById('app');

if (!container) {
    throw new Error('React could not find the app element.');
}

createRoot(container).render(<HomePage />);
