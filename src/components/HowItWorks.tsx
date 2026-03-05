export default function HowItWorks() {
    return (
        <section className="bg-white py-12" id="how-it-works">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col-reverse md:flex-row items-center gap-12 md:gap-16">
                    <div className="w-full md:w-1/2">
                        <div className="relative">
                            <img
                                alt="Stylist at work"
                                className="rounded-xl shadow-2xl relative z-10 w-full h-[500px] object-cover"
                                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                            />
                            <div className="absolute -top-6 -left-6 size-48 bg-lavender/50 rounded-full z-0"></div>
                            <div className="absolute -bottom-6 -right-6 size-32 bg-gold/20 rounded-full z-0"></div>
                        </div>
                    </div>
                    <div className="w-full md:w-1/2">
                        <h2 className="text-4xl font-display font-bold mb-8">The Transformation Journey</h2>
                        <div className="space-y-12">
                            <div className="flex gap-6">
                                <span className="text-4xl font-display italic opacity-50 text-primary">01</span>
                                <div>
                                    <h4 className="text-xl font-bold mb-2">Consultation</h4>
                                    <p className="text-secondary-text">
                                        A deep dive into your lifestyle, style goals, and a comprehensive audit of your current wardrobe.
                                    </p>
                                </div>
                            </div>
                            <div className="flex gap-6">
                                <span className="text-4xl font-display italic opacity-50 text-secondary">02</span>
                                <div>
                                    <h4 className="text-xl font-bold mb-2">Styling</h4>
                                    <p className="text-secondary-text">
                                        I meticulously curate fresh, sophisticated looks using only pieces you already own—no shopping required.
                                    </p>
                                </div>
                            </div>
                            <div className="flex gap-6">
                                <span className="text-4xl font-display italic opacity-50 text-gold">03</span>
                                <div>
                                    <h4 className="text-xl font-bold mb-2">Transformation</h4>
                                    <p className="text-secondary-text">
                                        Receive a bespoke digital lookbook and experience a renewed sense of confidence every time you get dressed.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
