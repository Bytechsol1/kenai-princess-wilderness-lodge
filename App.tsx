import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Dining from './components/Dining';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import ChatWidget from './components/ChatWidget';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Hero />
        <About />
        <Dining />
        <Reviews />
      </main>
      <Contact />
      <ChatWidget />
    </div>
  );
}

export default App;