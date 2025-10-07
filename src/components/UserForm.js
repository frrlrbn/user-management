'use client';

import { useState, useEffect } from 'react';

export default function UserForm({ onUserAdded, editingUser, onCancelEdit }) {
  const [formData, setFormData] = useState({
    id: null,
    name: '',
    email: '',
    profilePhoto: null
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [previewUrl, setPreviewUrl] = useState(null);
  const isEditMode = !!editingUser;

  // Populate form when editing
  useEffect(() => {
    if (editingUser) {
      setFormData({
        id: editingUser.id,
        name: editingUser.name,
        email: editingUser.email,
        profilePhoto: null
      });
      if (editingUser.profile_photo) {
        setPreviewUrl(editingUser.profile_photo);
      }
    } else {
      resetForm();
    }
  }, [editingUser]);

  const resetForm = () => {
    setFormData({ id: null, name: '', email: '', profilePhoto: null });
    setPreviewUrl(null);
    setMessage({ type: '', text: '' });
    const fileInput = document.getElementById('profilePhoto');
    if (fileInput) fileInput.value = '';
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({ ...prev, profilePhoto: file }));
      
      // Create preview URL
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const formDataToSend = new FormData();
      formDataToSend.append('name', formData.name);
      formDataToSend.append('email', formData.email);
      
      if (isEditMode) {
        formDataToSend.append('id', formData.id);
      }
      
      if (formData.profilePhoto) {
        formDataToSend.append('profilePhoto', formData.profilePhoto);
      }

      const response = await fetch('/api/users', {
        method: isEditMode ? 'PUT' : 'POST',
        body: formDataToSend,
      });

      const data = await response.json();

      if (data.success) {
        setMessage({ 
          type: 'success', 
          text: isEditMode ? 'User updated successfully!' : 'User added successfully!' 
        });
        
        if (!isEditMode) {
          resetForm();
        }
        
        // Notify parent component
        if (onUserAdded) onUserAdded();
        
        // Clear edit mode after short delay
        if (isEditMode && onCancelEdit) {
          setTimeout(() => {
            onCancelEdit();
          }, 1500);
        }
      } else {
        setMessage({ type: 'error', text: data.message || `Failed to ${isEditMode ? 'update' : 'add'} user` });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'An error occurred. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    resetForm();
    if (onCancelEdit) onCancelEdit();
  };

  return (
    <div className="border border-black dark:border-white h-full flex flex-col">
      {/* Terminal-style Header - Responsive */}
      <div className="border-b border-black dark:border-white p-2 sm:p-3 bg-white dark:bg-black">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 sm:gap-2 flex-1 min-w-0">
            <span className="font-mono text-[10px] sm:text-xs text-black dark:text-white">$</span>
            <h2 className="text-xs sm:text-sm font-bold text-black dark:text-white uppercase tracking-wider font-heading truncate">
              {isEditMode ? (
                <>
                  <span className="hidden sm:inline">./edit-user --id={formData.id}</span>
                  <span className="sm:hidden">./edit #{formData.id}</span>
                </>
              ) : (
                <>
                  <span className="hidden sm:inline">./create-user --new</span>
                  <span className="sm:hidden">./create</span>
                </>
              )}
            </h2>
          </div>
          {isEditMode && (
            <button
              onClick={handleCancel}
              className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center border border-black dark:border-white text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black font-mono text-xs flex-shrink-0"
              title="Cancel"
            >
              ✕
            </button>
          )}
        </div>
      </div>
      
      {/* Terminal Message - Responsive */}
      {message.text && (
        <div className={`mx-3 sm:mx-4 mt-3 sm:mt-4 p-2 sm:p-3 border font-mono text-[10px] sm:text-xs ${
          message.type === 'success' 
            ? 'bg-black dark:bg-white text-white dark:text-black border-black dark:border-white' 
            : 'border-black dark:border-white text-black dark:text-white'
        }`}>
          <div className="flex items-start gap-2">
            <span className="font-bold flex-shrink-0">{message.type === 'success' ? '[OK]' : '[ERROR]'}</span>
            <span className="break-words">{message.text}</span>
          </div>
        </div>
      )}

      {/* Form - Responsive */}
      <form onSubmit={handleSubmit} className="flex-1 p-3 sm:p-4 space-y-3 sm:space-y-4 overflow-auto">
        {/* Name Input */}
        <div>
          <label htmlFor="name" className="block text-[10px] sm:text-xs font-bold text-black dark:text-white uppercase mb-1 sm:mb-2 font-heading">
            <span className="font-mono">&gt;</span> NAME *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            required
            className="w-full px-2 sm:px-3 py-2 bg-white dark:bg-black border-2 border-black dark:border-white focus:outline-none text-black dark:text-white text-xs sm:text-sm font-mono"
            placeholder="john_doe"
          />
        </div>

        {/* Email Input */}
        <div>
          <label htmlFor="email" className="block text-[10px] sm:text-xs font-bold text-black dark:text-white uppercase mb-1 sm:mb-2 font-heading">
            <span className="font-mono">&gt;</span> EMAIL *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            required
            className="w-full px-2 sm:px-3 py-2 bg-white dark:bg-black border-2 border-black dark:border-white focus:outline-none text-black dark:text-white text-xs sm:text-sm font-mono"
            placeholder="user@localhost"
          />
        </div>

        {/* Photo Upload */}
        <div>
          <label htmlFor="profilePhoto" className="block text-[10px] sm:text-xs font-bold text-black dark:text-white uppercase mb-1 sm:mb-2 font-heading">
            <span className="font-mono">&gt;</span> PHOTO
          </label>
          <input
            type="file"
            id="profilePhoto"
            name="profilePhoto"
            onChange={handleFileChange}
            accept="image/*"
            className="w-full px-2 sm:px-3 py-2 bg-white dark:bg-black border-2 border-black dark:border-white text-[10px] sm:text-xs text-black dark:text-white font-mono file:mr-2 file:py-1 file:px-2 sm:file:px-3 file:border-0 file:bg-black file:text-white dark:file:bg-white dark:file:text-black file:font-bold file:text-[10px] sm:file:text-xs cursor-pointer"
          />

          {/* Photo Preview - Responsive */}
          {previewUrl && (
            <div className="mt-2 sm:mt-3 border border-black dark:border-white p-2">
              <div className="font-mono text-[8px] sm:text-[9px] text-black dark:text-white mb-2">
                $ cat image.preview
              </div>
              <img 
                src={previewUrl} 
                alt="Preview" 
                className="w-full h-24 sm:h-32 object-cover border border-black dark:border-white"
              />
              <p className="text-[10px] sm:text-xs font-bold text-black dark:text-white mt-2 font-mono">[LOADED]</p>
            </div>
          )}
        </div>

        {/* Terminal-style Buttons - Responsive */}
        <div className="space-y-2 pt-2">
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black dark:bg-white text-white dark:text-black font-bold py-2 sm:py-3 px-3 sm:px-4 disabled:opacity-50 disabled:cursor-not-allowed text-xs sm:text-sm uppercase font-heading font-mono"
          >
            {loading ? (
              <>
                <span className="hidden sm:inline">{isEditMode ? '$ ./update.sh [RUNNING...]' : '$ ./insert.sh [RUNNING...]'}</span>
                <span className="sm:hidden">[RUNNING...]</span>
              </>
            ) : (
              <>
                <span className="hidden sm:inline">{isEditMode ? '$ ./update.sh --execute' : '$ ./insert.sh --execute'}</span>
                <span className="sm:hidden">{isEditMode ? '$ ./update' : '$ ./insert'}</span>
              </>
            )}
          </button>

          {isEditMode && (
            <button
              type="button"
              onClick={handleCancel}
              className="w-full border-2 border-black dark:border-white bg-white dark:bg-black text-black dark:text-white font-bold py-2 sm:py-3 px-3 sm:px-4 text-xs sm:text-sm uppercase font-heading font-mono"
            >
              $ exit
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
