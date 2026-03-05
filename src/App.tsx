import Header from './components/Header'
import Hero from './components/Hero'
import ValueProp from './components/ValueProp'
import HowItWorks from './components/HowItWorks'
import Services from './components/Services'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-background-light font-sans text-primary-text">
      <Header />
      <main className="pt-20">
        <Hero />
        <ValueProp />
        <HowItWorks />
        <Services />
        <Testimonials />
      </main>
      <Footer />
    </div>
  )
}

export default App
