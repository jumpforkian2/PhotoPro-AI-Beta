import React, { useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ImageEditor } from './components/ImageEditor';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  
  useEffect(() => {
    const initKey = async () => {
        try {
            const win = window as any;
            if (win.aistudio) {
                const hasKey = await win.aistudio.hasSelectedApiKey();
                if (!hasKey) {
                    await win.aistudio.openSelectKey();
                }
            }
        } catch (e) {
            console.error("Error initializing API key", e);
        }
    };
    initKey();
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans">
      <Header />
      
      <main className="flex-grow">
        <Hero />
        <ImageEditor />
      </main>

      <Footer />
    </div>
  );
};

export default App;