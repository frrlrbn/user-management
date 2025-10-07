'use client';

import { useState } from 'react';

export default function UserList({ users, onUserDeleted, onUserEdit }) {
  const [deletingId, setDeletingId] = useState(null);

  const handleDelete = async (id) => {
    if (!confirm('Delete this user?')) {
      return;
    }

    setDeletingId(id);
    
    try {
      const response = await fetch(`/api/users?id=${id}`, {
        method: 'DELETE',
      });

      const data = await response.json();

      if (data.success) {
        if (onUserDeleted) onUserDeleted();
      } else {
        alert(data.message || 'Failed to delete');
      }
    } catch (error) {
      alert('Error occurred');
    } finally {
      setDeletingId(null);
    }
  };

  const handleEdit = (user) => {
    if (onUserEdit) {
      onUserEdit(user);
    }
  };

  if (!users || users.length === 0) {
    return (
      <div className="border border-black dark:border-white h-full flex items-center justify-center p-4 sm:p-8">
        <div className="text-center">
          <div className="font-mono text-xs sm:text-sm text-black dark:text-white mb-3 sm:mb-4">
            <div className="truncate">$ ls -la /var/db/users/</div>
            <div className="mt-2">total 0</div>
            <div className="hidden sm:block">drwxr-xr-x 2 root root 4096</div>
          </div>
          <h3 className="text-xs sm:text-sm font-bold text-black dark:text-white uppercase mb-2 font-heading">[EMPTY] NO USERS</h3>
          <p className="text-[10px] sm:text-xs text-black dark:text-white font-mono">
            &gt; ./create-user --new
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="border border-black dark:border-white h-full flex flex-col">
      {/* Terminal-style Header - Responsive */}
      <div className="border-b border-black dark:border-white p-2 sm:p-3 bg-white dark:bg-black">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 sm:gap-2 flex-1 min-w-0">
            <span className="font-mono text-[10px] sm:text-xs text-black dark:text-white">$</span>
            <h2 className="text-xs sm:text-sm font-bold text-black dark:text-white uppercase tracking-wider font-heading truncate">
              <span className="hidden sm:inline">cat /proc/users | wc -l: {users.length}</span>
              <span className="sm:hidden">users: {users.length}</span>
            </h2>
          </div>
        </div>
      </div>

      {/* User List - Terminal style Responsive */}
      <div className="flex-1 overflow-auto">
        {users.map((user, index) => (
          <div 
            key={user.id} 
            className="border-b border-black dark:border-white p-2 sm:p-3 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black group font-mono"
          >
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Terminal prefix */}
              <div className="flex-shrink-0 text-[10px] sm:text-xs opacity-50">
                [{index + 1}]
              </div>

              {/* Avatar */}
              <div className="flex-shrink-0">
                {user.profile_photo ? (
                  <img
                    src={user.profile_photo}
                    alt={user.name}
                    className="w-8 h-8 sm:w-10 sm:h-10 object-cover border border-black dark:border-white group-hover:border-white dark:group-hover:border-black"
                  />
                ) : (
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-black dark:bg-white group-hover:bg-white dark:group-hover:bg-black flex items-center justify-center border border-black dark:border-white group-hover:border-white dark:group-hover:border-black">
                    <span className="text-white dark:text-black group-hover:text-black dark:group-hover:text-white text-xs sm:text-sm font-bold font-heading">
                      {user.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                )}
              </div>

              {/* User Info */}
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-xs sm:text-sm truncate font-heading">
                  {user.name}
                </h3>
                <p className="text-[10px] sm:text-xs truncate opacity-75 font-mono">
                  &lt;{user.email}&gt;
                </p>
              </div>

              {/* Terminal Actions */}
              <div className="flex gap-1 flex-shrink-0">
                <button
                  onClick={() => handleEdit(user)}
                  className="px-1.5 sm:px-2 py-1 border border-black dark:border-white group-hover:border-white dark:group-hover:border-black text-[10px] sm:text-xs font-bold font-mono"
                  title="Edit"
                >
                  [E]
                </button>
                <button
                  onClick={() => handleDelete(user.id)}
                  disabled={deletingId === user.id}
                  className="px-1.5 sm:px-2 py-1 border border-black dark:border-white group-hover:border-white dark:group-hover:border-black text-[10px] sm:text-xs font-bold disabled:opacity-50 font-mono"
                  title="Delete"
                >
                  {deletingId === user.id ? '[...]' : '[X]'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Terminal Footer - Responsive */}
      <div className="border-t border-black dark:border-white p-2">
        <p className="text-[10px] sm:text-xs font-bold text-black dark:text-white font-mono truncate">
          <span className="hidden sm:inline">$ echo "Total: {users.length} records" &gt;&gt; /var/log/users.log</span>
          <span className="sm:hidden">$ total: {users.length}</span>
        </p>
      </div>
    </div>
  );
}
