
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Tracking from './components/Tracking';
import QuoteForm from './components/QuoteForm';
import Contact from './components/Contact';
import Assistant from './components/Assistant';

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Tracking />
        <QuoteForm />
        <Contact />
      </main>
      
      <footer className="bg-slate-900 text-white py-12">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center border-b border-slate-800 pb-8 mb-8">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold">AF</div>
              <span className="font-bold text-xl tracking-tight">AF Logistic & Services</span>
            </div>
            <div className="flex gap-8">
              <a href="#" className="text-slate-400 hover:text-white transition-colors text-sm">Política de Privacidade</a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors text-sm">Termos e Condições</a>
            </div>
          </div>
          <div className="text-center md:text-left">
            <p className="text-slate-500 text-sm">
              &copy; {new Date().getFullYear()} AF Logistic & Services, Lda | Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating AI Assistant */}
      <Assistant />

      {/* Tailwind animation definitions */}
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in-down {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
        .animate-fade-in-down {
          animation: fade-in-down 0.3s ease-out forwards;
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.4s ease-out forwards;
        }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
      `}</style>
    </div>
  );
};

export default App;
