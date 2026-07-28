import { Header } from './components/layout/Header';
import { Hero } from './components/sections/Hero';
import { Services } from './components/sections/Services';
import { WorkflowFlow } from './components/sections/WorkflowFlow';
import { OurWork } from './components/sections/OurWork';
import { Testimonials } from './components/sections/Testimonials';
import { ContactCTA } from './components/sections/ContactCTA';
import { Pricing } from './components/sections/Pricing';
import { FAQ } from './components/sections/FAQ';
import { Footer } from './components/layout/Footer';

export function App() {
  return (
    <div className="min-h-screen bg-white text-[#0B2545] font-sans antialiased selection:bg-[#38BDF8]/20 selection:text-[#0B2545]">
      {/* Header Navigation */}
      <Header />

      {/* Main Page Content */}
      <main>
        {/* §3.2 Hero */}
        <Hero />

        {/* §3.3 Services */}
        <Services />

        {/* §3.4 Process / Workflow (Horizontal side-by-side timeline) */}
        <WorkflowFlow />

        {/* §3.5 Our Work Showcase (Reels Carousel + IG Carousel Posts) */}
        <OurWork />

        {/* §3.6 Testimonials */}
        <Testimonials />

        {/* §3.9 Contact / Book a Call CTA */}
        <ContactCTA />

        {/* §3.7 Pricing */}
        <Pricing />

        {/* §3.8 FAQ */}
        <FAQ />
      </main>

      {/* §3.10 Footer */}
      <Footer />
    </div>
  );
}

export default App;
