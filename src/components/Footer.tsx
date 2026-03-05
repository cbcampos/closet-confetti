export default function Footer() {
    return (
        <footer className="bg-white text-primary-text border-t border-primary/20 py-12">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid md:grid-cols-4 gap-12">
                    <div className="col-span-2">
                        <div className="flex items-center gap-2 mb-6">
                            <span className="font-display font-bold text-2xl text-primary">Closet Confetti</span>
                        </div>
                        <p className="max-w-sm mb-8 text-secondary-text">
                            Elevating your personal style through the art of reimagination. Sustainable fashion, one closet at a time.
                        </p>
                        <div className="flex gap-4">
                            <a className="size-10 rounded-full border flex items-center justify-center hover:bg-primary hover:text-white transition-all border-primary/20 text-primary" href="#">
                                <span className="material-symbols-outlined text-sm">public</span>
                            </a>
                            <a className="size-10 rounded-full border flex items-center justify-center hover:bg-primary hover:text-white transition-all border-primary/20 text-primary" href="#">
                                <span className="material-symbols-outlined text-sm">alternate_email</span>
                            </a>
                        </div>
                    </div>
                    <div>
                        <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-primary-text">Explore</h4>
                        <ul className="space-y-4 text-secondary-text">
                            <li><a className="transition-colors hover:text-primary" href="#how-it-works">Our Approach</a></li>
                            <li><a className="transition-colors hover:text-primary" href="#">Digital Lookbook</a></li>
                            <li><a className="transition-colors hover:text-primary" href="#">FAQ</a></li>
                            <li><a className="hover:text-primary transition-colors underline decoration-primary/30" href="https://closet-confetti.netlify.app/" target="_blank" rel="noopener noreferrer">Client Intake Form</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-primary-text">Connect</h4>
                        <p className="mb-6 text-secondary-text">Ready to reimagine your style? Start your journey today.</p>
                        <a
                            href="https://closet-confetti.netlify.app/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block text-center bg-primary text-white w-full py-3 rounded-lg font-bold hover:shadow-lg hover:shadow-primary/30 transition-all">
                            Schedule Consultation
                        </a>
                    </div>
                </div>
                <div className="pt-12 mt-12 border-t flex flex-col md:flex-row justify-between items-center gap-6 border-primary/20">
                    <p className="text-sm text-secondary-text">© 2026 Closet Confetti. All rights reserved.</p>
                    <div className="flex gap-8 text-sm text-secondary-text">
                        <a className="hover:text-primary transition-colors" href="#">Privacy Policy</a>
                        <a className="hover:text-primary transition-colors" href="#">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}
