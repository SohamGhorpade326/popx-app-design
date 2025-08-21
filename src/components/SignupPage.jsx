import React, { useState } from 'react';

const SignupPage = ({ onSignupSuccess }) => {
  const [formData, setFormData] = useState({
    fullName: '', phone: '', email: '', password: '', company: '', isAgency: 'No',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    onSignupSuccess({ name: formData.fullName, email: formData.email });
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Create your PopX account</h1>
      <form onSubmit={handleSubmit}>
        <div className="relative my-6">
          <label className="absolute -top-3.5 left-2 bg-white px-1 text-sm text-indigo-600 font-semibold">Full Name*</label>
          <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="Marry Doe" className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500" required />
        </div>
        <div className="relative my-6">
          <label className="absolute -top-3.5 left-2 bg-white px-1 text-sm text-indigo-600 font-semibold">Phone number*</label>
          <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="Marry Doe" className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500" required />
        </div>
        <div className="relative my-6">
          <label className="absolute -top-3.5 left-2 bg-white px-1 text-sm text-indigo-600 font-semibold">Email address*</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Marry Doe" className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500" required />
        </div>
        <div className="relative my-6">
          <label className="absolute -top-3.5 left-2 bg-white px-1 text-sm text-indigo-600 font-semibold">Password*</label>
          <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="Marry Doe" className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500" required />
        </div>
        <div className="relative my-6">
          <label className="absolute -top-3.5 left-2 bg-white px-1 text-sm text-indigo-600 font-semibold">Company name</label>
          <input type="text" name="company" value={formData.company} onChange={handleChange} placeholder="Marry Doe" className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500" />
        </div>
        <div className="my-6">
            <p className="text-gray-600 mb-2">Are you an Agency?*</p>
            <div className="flex items-center">
                <input type="radio" id="yes" name="isAgency" value="Yes" checked={formData.isAgency === 'Yes'} onChange={handleChange} className="mr-2"/>
                <label htmlFor="yes" className="mr-4">Yes</label>
                <input type="radio" id="no" name="isAgency" value="No" checked={formData.isAgency === 'No'} onChange={handleChange} className="mr-2"/>
                <label htmlFor="no">No</label>
            </div>
        </div>
        <button type="submit" className="w-full bg-indigo-600 text-white py-3 rounded-md font-semibold hover:bg-indigo-700 transition duration-300 mt-4">
          Create Account
        </button>
      </form>
    </div>
  );
};

export default SignupPage;