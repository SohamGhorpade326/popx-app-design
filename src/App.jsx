import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import LoginPage from './components/LoginPage';
import SignupPage from './components/SignupPage';
import AccountSettingsPage from './components/AccountSettingsPage';

function App() {
  const [page, setPage] = useState('landing');
  const [userData, setUserData] = useState(null);

  const navigateTo = (pageName) => {
    setPage(pageName);
  };

  const handleAuthSuccess = (data) => {
    setUserData(data);
    navigateTo('settings');
  };

  const renderContent = () => {
    switch (page) {
      case 'signup':
        return <SignupPage onSignupSuccess={handleAuthSuccess} />;
      case 'login':
        return <LoginPage onLoginSuccess={handleAuthSuccess} />;
      case 'settings':
        return <AccountSettingsPage userData={userData} />;
      case 'landing':
      default:
        return <LandingPage navigateTo={navigateTo} />;
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen font-sans flex items-center justify-center">
      <div className="w-full max-w-sm bg-white shadow-lg rounded-lg overflow-hidden">
        {renderContent()}
      </div>
    </div>
  );
}

export default App;