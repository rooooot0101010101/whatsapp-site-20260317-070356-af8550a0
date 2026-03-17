import React from 'react';

const Home = () => {
  return (
    <div className="bg-gray-900 text-gray-100">
      <section id="home" className="flex flex-col items-center justify-center h-screen text-center py-8">
        <h1 className="text-5xl font-bold mb-4">Transform Your Fitness Journey</h1>
        <p className="text-lg mb-8">Join Rahul, your dedicated fitness coach, for personalized training programs!</p>
        <a href="#contact" className="bg-orange-500 text-white py-2 px-4 rounded hover:bg-orange-600 transition">Get Started</a>
      </section>

      <section id="about" className="py-16 px-4">
        <h2 className="text-4xl font-semibold text-center mb-8">About Rahul</h2>
        <div className="max-w-2xl mx-auto">
          <p className="mb-4">Rahul is a certified fitness trainer with over a decade of experience in helping clients achieve their health goals.</p>
          <h3 className="text-2xl font-bold">Philosophy</h3>
          <p className="mb-4">Fitness is not about being better than someone else, it’s about being better than you used to be.</p>
          <h3 className="text-2xl font-bold">Qualifications</h3>
          <p>Certified Personal Trainer | Nutrition Specialist</p>
        </div>
      </section>

      <section id="training-programs" className="bg-gray-800 py-16 px-4">
        <h2 className="text-4xl font-semibold text-center mb-8">Training Programs</h2>
        <ul className="space-y-4">
          <li className="bg-gray-700 p-6 rounded-lg shadow-md">
            <h3 className="text-2xl font-bold">Program Overview</h3>
            <p>Tailored fitness plans designed for individual needs.</p>
          </li>
          <li className="bg-gray-700 p-6 rounded-lg shadow-md">
            <h3 className="text-2xl font-bold">Individual Programs</h3>
            <p>One-on-one coaching to help you reach your goals.</p>
          </li>
          <li className="bg-gray-700 p-6 rounded-lg shadow-md">
            <h3 className="text-2xl font-bold">Schedule</h3>
            <p>Flexible training sessions to fit your lifestyle.</p>
          </li>
        </ul>
      </section>

      <section id="client-transformations" className="py-16 px-4">
        <h2 className="text-4xl font-semibold text-center mb-8">Client Transformations</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gray-700 p-6 rounded-lg shadow-md">
            <h3 className="text-2xl font-bold">Before & After</h3>
            <img src="/placeholders/transformation1.svg" alt="Transformation 1" className="w-full h-auto mb-4" />
          </div>
          <div className="bg-gray-700 p-6 rounded-lg shadow-md">
            <h3 className="text-2xl font-bold">Success Stories</h3>
            <p>Hear from clients who transformed their lives with Rahul's guidance.</p>
          </div>
        </div>
      </section>

      <section id="pricing-plans" className="bg-gray-800 py-16 px-4">
        <h2 className="text-4xl font-semibold text-center mb-8">Pricing Plans</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gray-700 p-6 rounded-lg shadow-md">
            <h3 className="text-2xl font-bold">Basic Plan</h3>
            <p className="text-lg">$29/month</p>
          </div>
          <div className="bg-gray-700 p-6 rounded-lg shadow-md">
            <h3 className="text-2xl font-bold">Premium Plan</h3>
            <p className="text-lg">$49/month</p>
          </div>
          <div className="bg-gray-700 p-6 rounded-lg shadow-md">
            <h3 className="text-2xl font-bold">Custom Plan</h3>
            <p className="text-lg">Tailored to your needs.</p>
          </div>
        </div>
      </section>

      <section id="contact" className="py-16 px-4">
        <h2 className="text-4xl font-semibold text-center mb-8">Contact Me</h2>
        <form className="max-w-lg mx-auto">
          <input type="text" placeholder="Your Name" className="w-full p-3 mb-4 bg-gray-700 text-gray-100 rounded" required />
          <input type="email" placeholder="Your Email" className="w-full p-3 mb-4 bg-gray-700 text-gray-100 rounded" required />
          <textarea placeholder="Your Message" className="w-full p-3 mb-4 bg-gray-700 text-gray-100 rounded" required></textarea>
          <button type="submit" className="w-full bg-orange-500 text-white py-2 rounded hover:bg-orange-600 transition">Send Message</button>
        </form>
      </section>

      <footer className="bg-gray-800 py-4 text-center">
        <p>&copy; 2023 Rahul Fitness Coach. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default Home;