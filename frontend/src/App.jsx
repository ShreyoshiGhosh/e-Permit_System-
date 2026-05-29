import React, { useState } from 'react';
import Login from './pages/Login';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import UserManagement from './pages/UserManagement';
import ManagePermits from './pages/ManagePermits';
import ReviewPermits from './pages/ReviewPermits';
import ApprovedPermits from './pages/ApprovedPermits';
import MyPermits from './pages/MyPermits';
import IssuePermit from './pages/IssuePermit';



function App() {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('');

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    // Route them to their specific default dashboard based on their role
    if (userData.role === 'Admin') setActiveTab('users');
    else if (userData.role === 'Supervisor') setActiveTab('review_permits');
    else setActiveTab('issue_permit'); // Workers default
  };

  const handleLogout = () => {
    setUser(null);
  };

  // 1. AUTHENTICATION GATE
  if (!user) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  // 2. MAIN APPLICATION INTERFACE
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans transition-colors duration-300">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} role={user.role} />
      <Header user={user} onLogout={handleLogout} />

      <main className="pl-72 pt-20">
        <div className="p-10">

          {/* --- ADMIN VIEWS --- */}
          {activeTab === 'users' && <UserManagement />}
          {activeTab === 'manage_permits' && <ManagePermits user={user} />}

          {/* --- SUPERVISOR VIEWS --- */}
          {activeTab === 'review_permits' && <ReviewPermits user={user} />}


          {/* --- WORKER VIEWS --- */}
          {activeTab === 'issue_permit' && (<IssuePermit user={user} />)}

          {activeTab === 'my_permits' && (<MyPermits user={user} />)}

          {/* --- SHARED VIEWS (Supervisor & Worker) --- */}
          {activeTab === 'approved_permits' && (<ApprovedPermits user={user} />)}

        </div>
      </main>
    </div>
  );
}

export default App;
