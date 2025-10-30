
import React, { useState } from 'react';

const AITutor: React.FC = () => {
    const [prompt, setPrompt] = useState('');

    const handleSend = () => {
        if (prompt.trim() === '') return;
        console.log('AI Tutor Prompt:', prompt);
        setPrompt('');
    };

    const handleKeyPress = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter') {
            handleSend();
        }
    };

    return (
        <section className="bg-brand-green">
            <div className="max-w-4xl mx-auto text-center py-16 px-4 sm:py-20 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                    <span className="block">Have a Question?</span>
                    <span className="block text-green-200">Ask Our AI Tutor</span>
                </h2>
                <p className="mt-4 text-lg leading-6 text-green-100">
                    Powered by Google's Gemini API, our AI Tutor can help you with complex topics, define key terms, or prepare you for assignments.
                </p>
                <div className="mt-8 w-full max-w-lg mx-auto">
                    <div className="mt-1 relative rounded-md shadow-sm">
                        <input
                            type="text"
                            name="ai_prompt"
                            id="ai_prompt"
                            className="focus:ring-brand-light-green focus:border-brand-light-green block w-full pl-4 pr-24 sm:text-sm border-gray-300 rounded-md py-3"
                            placeholder="Ask about crop diseases or soil types..."
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            onKeyPress={handleKeyPress}
                        />
                        <div className="absolute inset-y-0 right-0 flex py-1.5 pr-1.5">
                            <button
                                type="button"
                                onClick={handleSend}
                                className="inline-flex items-center border border-transparent rounded-md px-4 py-2 text-sm font-medium text-white bg-brand-light-green hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-light-green"
                            >
                                Send
                            </button>
                        </div>
                    </div>
                     <p className="mt-3 text-sm text-green-200">
                        *AI Tutor is a conceptual feature for demonstration purposes.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default AITutor;
