'use client';

import { useState, useEffect } from 'react';
import UserForm from '@/components/UserForm';
import UserList from '@/components/UserList';

export default function Home() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dbStatus, setDbStatus] = useState({ initialized: false, checking: true });
  const [editingUser, setEditingUser] = useState(null);

  useEffect(() => {
    checkAndInitDatabase();
  }, []);

  const checkAndInitDatabase = async () => {
    try {
      // Try to fetch users first
      const response = await fetch('/api/users');
      const data = await response.json();
      
      if (data.success) {
        setDbStatus({ initialized: true, checking: false });
        setUsers(data.data || []);
        setLoading(false);
      } else {
        // If failed, try to initialize database
        const initResponse = await fetch('/api/init');
        const initData = await initResponse.json();
        
        if (initData.success) {
          setDbStatus({ initialized: true, checking: false });
          fetchUsers();
        } else {
          setDbStatus({ initialized: false, checking: false, error: initData.message });
          setLoading(false);
        }
      }
    } catch (error) {
      setDbStatus({ initialized: false, checking: false, error: error.message });
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await fetch('/api/users');
      const data = await response.json();
      
      if (data.success) {
        setUsers(data.data || []);
      }
    } catch (error) {
      console.error('Failed to fetch users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEditUser = (user) => {
    setEditingUser(user);
    // Scroll to form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingUser(null);
  };

  if (dbStatus.checking) {
    return (
      <div className="h-screen bg-white dark:bg-black flex items-center justify-center p-4">
        <div className="text-center border border-black dark:border-white p-4 sm:p-8 max-w-md">
          <div className="font-mono text-[10px] sm:text-xs text-black dark:text-white mb-4 text-left">
            <div className="truncate">$ systemctl start postgresql</div>
            <div className="truncate">$ psql -h railway.app -U postgres</div>
            <div className="truncate">$ ./init-database.sh</div>
            <div className="mt-2">[<span className="terminal-cursor">█</span>] Connecting...</div>
          </div>
          <h2 className="text-base sm:text-lg font-bold text-black dark:text-white font-heading mt-4">INITIALIZING</h2>
        </div>
      </div>
    );
  }

  if (dbStatus.error) {
    return (
      <div className="h-screen bg-white dark:bg-black flex items-center justify-center p-4">
        <div className="max-w-md w-full border-2 border-black dark:border-white p-4 sm:p-8">
          <div className="mb-4 sm:mb-6">
            <div className="font-mono text-xs sm:text-sm text-black dark:text-white mb-4">
              <div className="truncate">$ psql -h railway.app -U postgres -d paas</div>
              <div className="mt-2">psql: error: connection failed:</div>
            </div>
            <h1 className="text-lg sm:text-2xl font-bold text-black dark:text-white mb-2 font-heading">[ERROR] CONNECTION FAILED</h1>
            <p className="text-xs sm:text-sm font-mono text-black dark:text-white">
              &gt; Unable to establish connection
            </p>
          </div>
          
          <div className="border border-black dark:border-white p-3 sm:p-4 mb-4 sm:mb-6 bg-black dark:bg-white">
            <p className="text-[10px] sm:text-xs font-mono text-white dark:text-black break-all">
              {dbStatus.error}
            </p>
          </div>

          <button
            onClick={checkAndInitDatabase}
            className="w-full bg-black dark:bg-white text-white dark:text-black font-bold py-2 sm:py-3 px-4 sm:px-6 font-heading font-mono text-xs sm:text-sm"
          >
            <span className="hidden sm:inline">$ ./retry-connection.sh</span>
            <span className="sm:hidden">$ ./retry.sh</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-white dark:bg-black flex flex-col overflow-hidden">
      {/* Terminal-style Header - Responsive */}
      <header className="border-b border-black dark:border-white bg-white dark:bg-black">
        <div className="container mx-auto px-3 sm:px-6 py-2">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div className="flex items-center gap-2 sm:gap-3">
              <span className="text-black dark:text-white font-mono text-xs sm:text-sm">root@paas:~$</span>
              <h1 className="text-xs sm:text-sm font-bold text-black dark:text-white font-heading truncate">
                <span className="hidden sm:inline">./user-management --mode=crud</span>
                <span className="sm:hidden">./user-mgmt</span>
              </h1>
            </div>
            <div className="flex items-center gap-2 text-[10px] sm:text-xs">
              <span className="font-mono text-black dark:text-white hidden sm:inline">[postgres@railway]</span>
              <div className="flex items-center gap-1 px-2 py-1 border border-black dark:border-white">
                <span className="w-1.5 h-1.5 bg-black dark:bg-white terminal-cursor"></span>
                <span className="font-bold font-mono text-black dark:text-white">ONLINE</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content - Responsive Bento Grid */}
      <main className="flex-1 overflow-auto">
        <div className="container mx-auto px-3 sm:px-6 py-3 sm:py-4 h-full">
          {/* Terminal-style Stats - Responsive */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3 sm:mb-4">
            <div className="border border-black dark:border-white p-2 sm:p-3">
              <div className="text-[8px] sm:text-[9px] font-mono text-black dark:text-white mb-1 truncate">$ cat /proc/users</div>
              <div className="text-lg sm:text-xl font-bold text-black dark:text-white font-heading">{users.length}</div>
              <div className="text-[9px] sm:text-[10px] font-bold text-black dark:text-white uppercase tracking-wider font-heading">USERS</div>
            </div>
            <div className="border border-black dark:border-white p-2 sm:p-3">
              <div className="text-[8px] sm:text-[9px] font-mono text-black dark:text-white mb-1 truncate">$ ls -l /photos</div>
              <div className="text-lg sm:text-xl font-bold text-black dark:text-white font-heading">{users.filter(u => u.profile_photo).length}</div>
              <div className="text-[9px] sm:text-[10px] font-bold text-black dark:text-white uppercase tracking-wider font-heading">PHOTOS</div>
            </div>
            <div className="border border-black dark:border-white p-2 sm:p-3">
              <div className="text-[8px] sm:text-[9px] font-mono text-black dark:text-white mb-1 truncate">$ curl /api/v1</div>
              <div className="text-lg sm:text-xl font-bold text-black dark:text-white font-heading">REST</div>
              <div className="text-[9px] sm:text-[10px] font-bold text-black dark:text-white uppercase tracking-wider font-heading">API</div>
            </div>
            <div className="border border-black dark:border-white p-2 sm:p-3">
              <div className="text-[8px] sm:text-[9px] font-mono text-black dark:text-white mb-1 truncate">$ echo $MODE</div>
              <div className="text-lg sm:text-xl font-bold text-black dark:text-white font-heading">CRUD</div>
              <div className="text-[9px] sm:text-[10px] font-bold text-black dark:text-white uppercase tracking-wider font-heading">FULL</div>
            </div>
          </div>

          {/* Main Bento Grid - Responsive */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 h-auto lg:h-[calc(100%-7rem)]">
            {/* User Form */}
            <div className="overflow-auto min-h-[400px] lg:min-h-0">
              <UserForm 
                onUserAdded={fetchUsers} 
                editingUser={editingUser}
                onCancelEdit={handleCancelEdit}
              />
            </div>

            {/* User List */}
            <div className="overflow-auto min-h-[400px] lg:min-h-0">
              {loading ? (
                <div className="border border-black dark:border-white p-4 sm:p-6 h-full flex items-center justify-center">
                  <div className="text-center">
                    <div className="font-mono text-[10px] sm:text-xs text-black dark:text-white mb-2">
                      <div>$ SELECT * FROM users;</div>
                      <div className="mt-2">[<span className="terminal-cursor">█</span>] Fetching data...</div>
                    </div>
                    <p className="text-xs font-bold text-black dark:text-white font-heading mt-2">LOADING</p>
                  </div>
                </div>
              ) : (
                <UserList 
                  users={users} 
                  onUserDeleted={fetchUsers}
                  onUserEdit={handleEditUser}
                />
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
