import { LanguageProvider } from './i18n/LanguageContext';
import { Language } from './i18n/translations';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PillarsSection } from './components/PillarsSection';
import { Showcase3DSection } from './components/Showcase3DSection';
import { AppsSection } from './components/AppsSection';
import { ErpSection } from './components/ErpSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { RaadAssistantWidget } from './components/RaadAssistantWidget';

export function App({ initialLang = 'en' }: { initialLang?: Language }) {
  return (
    <LanguageProvider initialLang={initialLang}>
      <div className="min-h-screen bg-[#070b14] text-slate-50">
        <Navbar />
        <main>
          <HeroSection />
          <PillarsSection />
          <Showcase3DSection />
          <AppsSection />
          <ErpSection />
          <ContactSection />
        </main>
        <Footer />
        <RaadAssistantWidget />
      </div>
    </LanguageProvider>
  );
}

export default App;
