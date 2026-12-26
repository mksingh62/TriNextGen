import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Contact from '@/components/Contact';
import Chatbot from '@/components/Chatbot';

const ContactPage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Navbar />
      <main className="flex-grow">
        <Contact />
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
};

export default ContactPage;
