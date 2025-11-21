import React from 'react';
import Layout from './components/Layout';
import FOIAGenerator from './components/FOIAGenerator';
import SeoArticle from './utils/SeoArticle';

const App: React.FC = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 md:py-12">
        <header className="text-center mb-10 animate-fadeIn">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight drop-shadow-lg">
            Free FOIA Request Letter Generator
          </h1>
          <p className="mt-2 text-lg md:text-xl text-gray-300 max-w-2xl mx-auto drop-shadow-md">
            Instantly generate a formal Freedom of Information Act request for any US Federal Agency. Private, free, and legally structured.
          </p>
        </header>
        
        <main className="max-w-5xl mx-auto">
          <div className="animate-float">
            <FOIAGenerator />
          </div>
          <div className="my-16 md:my-24"></div>
          <div className="animate-float-delayed">
             <SeoArticle />
          </div>
        </main>
      </div>
    </Layout>
  );
};

export default App;