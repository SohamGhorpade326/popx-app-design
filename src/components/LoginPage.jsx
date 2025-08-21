import React, { useState } from 'react';

const LoginPage = ({ onLoginSuccess }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Logging in with:', { email, password });
        onLoginSuccess({ name: 'Marry Doe', email: email });
    };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Signin to your PopX account</h1>
      <p className="text-gray-500 mb-8">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
      <form onSubmit={handleSubmit}>
        <div className="relative my-6">
          <label className="absolute -top-3.5 left-2 bg-white px-1 text-sm text-indigo-600 font-semibold">Email Address</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter email address" className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500" required />
        </div>
        <div className="relative my-6">
          <label className="absolute -top-3.5 left-2 bg-white px-1 text-sm text-indigo-600 font-semibold">Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter password" className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500" required />
        </div>
        <button type="submit" className="w-full bg-gray-400 text-white py-3 rounded-md font-semibold hover:bg-gray-500 transition duration-300 mt-4">
          Login
        </button>
      </form>
    </div>
  );
};

export default LoginPage;