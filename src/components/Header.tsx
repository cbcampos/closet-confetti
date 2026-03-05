import { useState } from 'react';

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="fixed top-0 w-full z-50 bg-background-light/90 backdrop-blur-md border-b border-primary/10">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    {/* Using text logo instead of placeholder image for cleaner look or we can keep the base64 */}
                    <span className="font-display font-bold text-2xl text-primary">Closet Confetti</span>
                </div>
                <nav className="hidden md:flex items-center gap-10">
                    <a className="text-sm font-medium hover:text-primary transition-colors" href="#how-it-works">How it Works</a>
                    <a className="text-sm font-medium hover:text-primary transition-colors" href="#services">Services</a>
                    <a className="text-sm font-medium hover:text-primary transition-colors" href="#testimonials">Testimonials</a>
                    <a
                        href="https://closet-confetti.netlify.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-primary text-white px-6 py-2.5 rounded-full text-sm font-bold hover:shadow-lg hover:shadow-primary/30 transition-all text-center">
                        Book Session
                    </a>
                </nav>
                <div className="md:hidden flex items-center">
                    <a href="https://closet-confetti.netlify.app/" target="_blank" rel="noopener noreferrer" className="mr-4 text-sm font-bold text-primary">Book</a>
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="material-symbols-outlined text-2xl text-primary">
                        {isMenuOpen ? 'close' : 'menu'}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {isMenuOpen && (
                <div className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-primary/10 shadow-lg py-4 flex flex-col px-6">
                    <a
                        className="py-3 text-lg font-medium border-b border-primary/5 text-primary-text"
                        href="#how-it-works"
                        onClick={() => setIsMenuOpen(false)}>
                        How it Works
                    </a>
                    <a
                        className="py-3 text-lg font-medium border-b border-primary/5 text-primary-text"
                        href="#services"
                        onClick={() => setIsMenuOpen(false)}>
                        Services
                    </a>
                    <a
                        className="py-3 text-lg font-medium text-primary-text"
                        href="#testimonials"
                        onClick={() => setIsMenuOpen(false)}>
                        Testimonials
                    </a>
                </div>
            )}
        </header>
    )
}
