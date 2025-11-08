import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Process from './components/Process';
import Faq from './components/Faq';
import About from './components/About';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-slate-50 text-slate-800">
      <Header />
      <main>
        <Hero />
        <Process />
        <Faq />
        <About />
      </main>
      <Footer />
    </div>
  );
}

export default App;