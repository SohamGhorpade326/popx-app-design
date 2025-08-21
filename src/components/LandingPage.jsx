import React from 'react';

const LandingPage = ({ navigateTo }) => {
  return (
    <div className="p-8 flex flex-col h-[80vh] justify-end">
      <div className="flex-grow"></div>
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome to PopX</h1>
      <p className="text-gray-500 mb-8">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
      <button
        onClick={() => navigateTo('signup')}
        className="w-full bg-indigo-600 text-white py-3 rounded-md font-semibold hover:bg-indigo-700 transition duration-300 mb-3"
      >
        Create Account
      </button>
      <button
        onClick={() => navigateTo('login')}
        className="w-full bg-indigo-200 text-indigo-800 py-3 rounded-md font-semibold hover:bg-indigo-300 transition duration-300"
      >
        Already Registered? Login
      </button>
    </div>
  );
};

export default LandingPage;