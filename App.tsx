
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CourseOverview from './components/CourseOverview';
import KeyFeatures from './components/KeyFeatures';
import Curriculum from './components/Curriculum';
import AITutor from './components/AITutor';
import Faq from './components/Faq';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-brand-cream text-brand-gray font-sans antialiased">
      <Header />
      <main>
        <Hero />
        <CourseOverview />
        <KeyFeatures />
        <Curriculum />
        <AITutor />
        <Faq />
      </main>
      <Footer />
    </div>
  );
};

export default App;
