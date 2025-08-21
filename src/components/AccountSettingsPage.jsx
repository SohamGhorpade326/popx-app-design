import React from 'react';

const AccountSettingsPage = ({ userData }) => {
  if (!userData) {
    return <div className="p-8"><h1 className="text-2xl font-bold">Loading...</h1></div>;
  }

  return (
    <div className="p-4">
        <h1 className="text-2xl font-bold text-gray-800 p-4">Account Settings</h1>
        <div className="flex items-center p-4">
            <div className="relative">
                <img src="https://placehold.co/80x80/EFEFEF/333?text=MD" alt="User Avatar" className="w-20 h-20 rounded-full" />
                <div className="absolute bottom-0 right-0 bg-indigo-600 rounded-full p-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                </div>
            </div>
            <div className="ml-4">
                <p className="font-bold text-lg">{userData.name}</p>
                <p className="text-gray-600">{userData.email}</p>
            </div>
        </div>
        <div className="p-4 border-b-2 border-dashed border-gray-300">
             <p className="text-gray-600">
                Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
            </p>
        </div>
    </div>
  );
};

export default AccountSettingsPage;