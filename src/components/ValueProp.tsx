export default function ValueProp() {
    return (
        <section className="bg-background-light py-12">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center">
                    <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
                        Your Closet Energy 🧥✨
                    </h2>
                    <div className="w-24 h-1 mx-auto mb-6 bg-primary"></div>
                    <p className="text-lg text-secondary-text max-w-2xl mx-auto">
                        How does your closet currently make you feel? Whether you're feeling <span className="italic font-medium text-primary-text">Overwhelmed — SOS</span>, or you love it and just want to level it up, we bring the magic you need. 💅
                    </p>
                </div>
                <div className="text-center mt-16 mb-8">
                    <h3 className="text-2xl font-bold font-display text-primary">What Kind of Magic Do You Want? ✨</h3>
                </div>
                <div className="grid md:grid-cols-3 gap-12 mt-12">
                    <div className="text-center group">
                        <div className="size-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm group-hover:shadow-xl transition-all border border-lavender group-hover:-translate-y-2 group-hover:rotate-6">
                            <span className="text-3xl">🧹</span>
                        </div>
                        <h3 className="text-xl font-bold mb-3 font-display">Closet Clean-out</h3>
                        <p className="text-secondary-text">Say goodbye to the chaos. We organize your wardrobe into ready-to-wear ensembles.</p>
                    </div>
                    <div className="text-center group">
                        <div className="size-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm group-hover:shadow-xl transition-all border border-lavender group-hover:-translate-y-2 group-hover:-rotate-6">
                            <span className="text-3xl">💃</span>
                        </div>
                        <h3 className="text-xl font-bold mb-3 font-display">Outfit Styling</h3>
                        <p className="text-secondary-text">Fresh, sophisticated looks curated using <span className="italic">only pieces you already own</span>—no shopping required.</p>
                    </div>
                    <div className="text-center group">
                        <div className="size-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm group-hover:shadow-xl transition-all border border-lavender group-hover:-translate-y-2 group-hover:rotate-6">
                            <span className="text-3xl">💻</span>
                        </div>
                        <h3 className="text-xl font-bold mb-3 font-display">Virtual Support</h3>
                        <p className="text-secondary-text">Take your style on the go with bespoke digital lookbooks and 30-day texting support.</p>
                    </div>
                </div>
            </div>
        </section>
    )
}
