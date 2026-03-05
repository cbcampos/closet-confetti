export default function Testimonials() {
    return (
        <>
            <section className="bg-white border-y border-primary/5 py-12" id="testimonials">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <span className="material-symbols-outlined text-primary text-5xl mb-6">format_quote</span>
                    <p className="text-3xl md:text-4xl font-display italic leading-relaxed mb-8 text-primary-text">
                        "I had a closet full of clothes but nothing to wear. Closet Confetti showed me that my best outfits were already hanging right in front of me. I've never felt more stylish or more relieved."
                    </p>
                    <div className="flex flex-col items-center">
                        <div className="size-16 rounded-full overflow-hidden mb-4 border-2 border-lavender">
                            <img
                                alt="Client Testimonial"
                                className="w-full h-full object-cover"
                                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                            />
                        </div>
                        <h5 className="font-bold text-lg">The Wardrobe-Weary Professional</h5>
                        <p className="text-secondary-text text-sm">Creative Director, NYC</p>
                    </div>
                </div>
            </section>

            {/* Instagram Feed Placeholder */}
            <section className="bg-lavender/20 py-12">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="text-2xl font-bold font-display">Styled with Confetti</h3>
                        <a className="text-sm font-bold text-primary flex items-center gap-2 hover:underline" href="#">
                            @styledwithconfetti <span className="material-symbols-outlined text-sm">open_in_new</span>
                        </a>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                        <div className="aspect-square bg-slate-200 rounded-lg overflow-hidden border border-white/20">
                            <img className="w-full h-full object-cover hover:scale-110 transition-transform" src="https://images.unsplash.com/photo-1550614000-4b95d4ed7947?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" />
                        </div>
                        <div className="aspect-square bg-slate-200 rounded-lg overflow-hidden border border-white/20">
                            <img className="w-full h-full object-cover hover:scale-110 transition-transform" src="https://images.unsplash.com/photo-1434389673669-e08b4cac3105?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" />
                        </div>
                        <div className="aspect-square bg-slate-200 rounded-lg overflow-hidden border border-white/20">
                            <img className="w-full h-full object-cover hover:scale-110 transition-transform" src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" />
                        </div>
                        <div className="aspect-square bg-slate-200 rounded-lg overflow-hidden border border-white/20">
                            <img className="w-full h-full object-cover hover:scale-110 transition-transform" src="https://images.unsplash.com/photo-1445205170230-053b83016050?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" />
                        </div>
                        <div className="aspect-square bg-slate-200 rounded-lg overflow-hidden border border-white/20 hidden md:block">
                            <img className="w-full h-full object-cover hover:scale-110 transition-transform" src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" />
                        </div>
                        <div className="aspect-square bg-slate-200 rounded-lg overflow-hidden border border-white/20 hidden lg:block">
                            <img className="w-full h-full object-cover hover:scale-110 transition-transform" src="https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" />
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
