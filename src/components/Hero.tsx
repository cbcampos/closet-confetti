import { useEffect } from 'react';
import confetti from 'canvas-confetti';

export default function Hero() {
    useEffect(() => {
        const duration = 2.5 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0, colors: ['#765C95', '#EB7A68', '#D6B660', '#C0BADD'] };

        const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

        const interval: any = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            confetti({
                ...defaults, particleCount,
                origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
            });
            confetti({
                ...defaults, particleCount,
                origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
            });
        }, 250);

        return () => clearInterval(interval);
    }, []);

    const triggerConfetti = () => {
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#765C95', '#EB7A68', '#D6B660', '#C0BADD']
        });
    };

    return (
        <section className="relative flex items-center overflow-hidden bg-white min-h-[60vh]">
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent z-10"></div>
                <img
                    alt="High-end Closet"
                    className="w-full h-full object-cover object-right"
                    src="https://images.unsplash.com/photo-1558769132-cb1fac08b4af?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
                />
            </div>
            <div className="container mx-auto px-6 relative z-20">
                <div className="max-w-2xl">
                    <span className="inline-block px-4 py-1 rounded-full bg-lavender text-primary text-xs font-bold uppercase tracking-widest mb-6 border border-primary/20">
                        Cool Girls Wear What They Want 👀✨
                    </span>
                    <h1 className="text-6xl md:text-8xl font-display font-bold leading-[0.9] mb-6 text-primary-text">
                        Your Closet, <br />
                        <span className="italic text-primary">Reimagined.</span>
                    </h1>
                    <p className="text-xl md:text-2xl font-light leading-relaxed mb-10 text-secondary-text max-w-lg">
                        Style you with your existing wardrobe. No new purchases required.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <a
                            href="https://closet-confetti.netlify.app/"
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={triggerConfetti}
                            className="bg-primary text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-primary/90 transition-all shadow-xl shadow-primary/20 text-center relative overflow-hidden group">
                            <span className="relative z-10">Book Your Style Session</span>
                            <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
                        </a>
                        <a
                            href="#testimonials"
                            className="border px-10 py-5 rounded-full font-bold text-lg hover:text-white transition-all border-primary text-primary hover:bg-primary text-center">
                            View Lookbook
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}
