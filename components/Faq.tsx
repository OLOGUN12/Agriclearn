
import React from 'react';
import Accordion from './Accordion';
import { faqData } from '../constants';

const Faq: React.FC = () => {
  return (
    <section id="faq" className="bg-brand-cream py-20 sm:py-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">Frequently Asked Questions</h2>
          <p className="mt-4 text-lg text-brand-gray">
            Find answers to common questions about the course.
          </p>
        </div>
        <div className="space-y-4">
          {faqData.map((item, index) => (
            <Accordion key={index} title={item.question}>
              <p className="text-brand-gray mt-2 px-4 pb-4">{item.answer}</p>
            </Accordion>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;
