import React from "react";

const Contact = () => {
  return (
    <section id="contact" className="py-16 bg-gray-850/10">
      <div className="container mx-auto px-4 max-w-2xl">
        <h2 className="text-3xl font-bold mb-4">Contact</h2>
        <p className="text-gray-300 mb-6">Email: <a href="mailto:youremail@example.com" className="text-indigo-400">mahidihasansupon.com</a></p>
        <p className="text-gray-300 mb-6">Whatt's Up Contact: <a href="mailto:youremail@example.com" className="text-indigo-400">+8801742169682</a></p>

        <div className="bg-gray-800 p-6 rounded-lg">
          <form action={`mailto:youremail@example.com`} method="post" encType="text/plain" className="space-y-4">
            <input name="name" className="w-full p-3 bg-gray-900 rounded" placeholder="Your name" />
            <input name="email" className="w-full p-3 bg-gray-900 rounded" placeholder="Your email" />
            <textarea name="message" className="w-full p-3 bg-gray-900 rounded" placeholder="Message" />
            <div className="flex gap-3">
              <button type="submit" className="bg-indigo-600 px-4 py-2 rounded">Send (mailto)</button>
              <a href="tel:+8801XXXXXXXXX" className="bg-gray-700 px-4 py-2 rounded">Call</a>
              <a href="https://wa.me/8801XXXXXXXXX" target="_blank" rel="noreferrer" className="bg-green-600 px-4 py-2 rounded">WhatsApp</a>
            </div>
          </form>
        </div>

      </div>
    </section>
  );
};

export default Contact;
