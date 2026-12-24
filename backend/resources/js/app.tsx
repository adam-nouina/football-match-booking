import { createRoot } from 'react-dom/client';

function HomePage() {
    return (
        <main className="min-h-screen bg-slate-50 px-6 py-12 text-slate-950">
            <h1 className="mx-auto max-w-5xl text-3xl font-bold sm:text-4xl">
                Football Match Booking
            </h1>
        </main>
    );
}

const container = document.getElementById('app');

if (!container) {
    throw new Error('React could not find the app element.');
}

createRoot(container).render(<HomePage />);
