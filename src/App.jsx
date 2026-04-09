import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Card from './components/Card';
import Subscribe from './components/Subscribe';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Header/>
      <main>
        <Hero/>
        <Card/>
        <Subscribe/>
      </main>
      <Footer/>
    </>
  );
}

export default App;
