
import React from 'react';

const CourseOverview: React.FC = () => {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <h2 className="text-base text-brand-light-green font-semibold tracking-wide uppercase">Course Overview</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            A New Perspective on Agriculture
          </p>
          <p className="mt-4 max-w-2xl text-xl text-brand-gray lg:mx-auto">
            This course demystifies agricultural science, presenting it not just as farming, but as a dynamic, technology-driven industry crucial for Nigeria's economy and food security. Go beyond the fields to explore agribusiness, policy, and the future of food.
          </p>
        </div>
      </div>
    </section>
  );
};

export default CourseOverview;
