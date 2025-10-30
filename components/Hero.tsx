import React from 'react';

const Hero: React.FC = () => {
  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative bg-brand-green pt-16 pb-32 sm:pt-24 sm:pb-40 lg:pt-32 lg:pb-48">
      <div className="absolute inset-0">
        <img className="w-full h-full object-cover" src="https://picsum.photos/1600/900?image=1078" alt="Lush green field" />
        <div className="absolute inset-0 bg-brand-green opacity-80 mix-blend-multiply"></div>
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
          Introduction to Agricultural Science
        </h1>
        <p className="mt-6 max-w-3xl mx-auto text-xl text-green-100">
          From ancient practices to modern innovations, discover the science that feeds the world. A comprehensive journey into crop production, animal husbandry, and sustainable agribusiness.
        </p>
        <div className="mt-10">
          <button
            onClick={() => handleScroll('curriculum')}
            className="text-base font-medium rounded-md text-brand-green bg-white hover:bg-green-50 px-8 py-3 transition-all duration-300 transform hover:scale-105"
          >
            Explore the Course
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
