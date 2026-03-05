export default function Services() {
    return (
        <section className="bg-background-light py-12" id="services">
            <div className="max-w-7xl mx-auto px-6 text-center">
                <h2 className="text-4xl font-display font-bold mb-10">Curated Styling Packages</h2>
                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {/* Package 1 */}
                    <div className="bg-white p-10 rounded-2xl border border-primary/10 shadow-lg hover:shadow-2xl transition-all text-left relative overflow-hidden group flex flex-col">
                        <div className="absolute top-0 right-0 p-4">
                            <span className="material-symbols-outlined text-primary/20 text-6xl group-hover:scale-110 transition-transform">inventory_2</span>
                        </div>
                        <h3 className="text-2xl font-display font-bold mb-2">The Closet Edit</h3>
                        <p className="text-primary font-bold text-xl mb-6">$295</p>
                        <ul className="space-y-4 mb-10 text-secondary-text">
                            <li className="flex items-center gap-3"><span className="material-symbols-outlined size-5 text-secondary">check</span> 2-Hour In-Home Session</li>
                            <li className="flex items-center gap-3"><span className="material-symbols-outlined size-5 text-secondary">check</span> Wardrobe Organization Audit</li>
                            <li className="flex items-center gap-3"><span className="material-symbols-outlined size-5 text-secondary">check</span> 5 Signature Reimagined Outfits</li>
                            <li className="flex items-center gap-3"><span className="material-symbols-outlined size-5 text-secondary">check</span> Basic Digital Style Guide</li>
                        </ul>
                        <a
                            href="https://closet-confetti.netlify.app/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-auto block text-center w-full py-4 rounded-lg border-2 border-primary text-primary font-bold hover:bg-primary hover:text-white transition-all">
                            Book Edit
                        </a>
                    </div>

                    {/* Package 2 */}
                    <div className="bg-white p-10 rounded-2xl border-2 shadow-lg hover:shadow-2xl transition-all text-left relative overflow-hidden group border-primary flex flex-col">
                        <div className="absolute top-0 right-0 p-4">
                            <span className="material-symbols-outlined text-gold/20 text-6xl group-hover:scale-110 transition-transform">diamond</span>
                        </div>
                        <div className="bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-full absolute top-6 left-10 uppercase tracking-widest">
                            Recommended
                        </div>
                        <h3 className="text-2xl font-display font-bold mb-2 mt-4">Full Wardrobe Refresh</h3>
                        <p className="text-primary font-bold text-xl mb-6">$550</p>
                        <ul className="space-y-4 mb-10 text-secondary-text">
                            <li className="flex items-center gap-3"><span className="material-symbols-outlined size-5 text-secondary">check</span> 5-Hour Deep Dive Session</li>
                            <li className="flex items-center gap-3"><span className="material-symbols-outlined size-5 text-secondary">check</span> Full Seasonal Rotation Styling</li>
                            <li className="flex items-center gap-3"><span className="material-symbols-outlined size-5 text-secondary">check</span> 20+ Digital Lookbook Entries</li>
                            <li className="flex items-center gap-3"><span className="material-symbols-outlined size-5 text-secondary">check</span> 30-Day Style Support via Text</li>
                        </ul>
                        <a
                            href="https://closet-confetti.netlify.app/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-auto block text-center w-full py-4 rounded-lg text-white font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 bg-primary">
                            Book Refresh
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}
