import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { Card, Button, Input, Badge } from '../components/ui/BaseComponents';
import { useAuth } from '../context/AuthContext';
import { Users, BookOpen, Briefcase, MessageSquare, Shield, Trash2, Edit2, Check, X, Loader2, Bell, Activity, MessageCircle, Star } from 'lucide-react';
import { Navigate } from 'react-router-dom';
import { api } from '../services/api';

export default function AdminPanel() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('users');

  // Check if admin
  if (user?.role !== 'admin') {
    return <Navigate to="/dashboard" />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="mb-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600 text-white">
              <Shield size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Admin Control Panel</h1>
              <p className="text-gray-600">Manage platform users, content, and system settings via REST APIs.</p>
            </div>
          </div>
        </header>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Tabs */}
          <aside className="w-full lg:w-64 shrink-0">
            <Card className="p-2">
              <TabButton 
                active={activeTab === 'users'} 
                onClick={() => setActiveTab('users')}
                icon={<Users size={18} />}
                label="User Management"
              />
              <TabButton 
                active={activeTab === 'resources'} 
                onClick={() => setActiveTab('resources')}
                icon={<BookOpen size={18} />}
                label="Resources"
              />
              <TabButton 
                active={activeTab === 'jobs'} 
                onClick={() => setActiveTab('jobs')}
                icon={<Briefcase size={18} />}
                label="Job Listings"
              />
              <TabButton 
                active={activeTab === 'forum_posts'} 
                onClick={() => setActiveTab('forum_posts')}
                icon={<MessageSquare size={18} />}
                label="Forum Moderation"
              />
              <TabButton 
                active={activeTab === 'platform_updates'} 
                onClick={() => setActiveTab('platform_updates')}
                icon={<Bell size={18} />}
                label="Platform Updates"
              />
              <TabButton 
                active={activeTab === 'activities'} 
                onClick={() => setActiveTab('activities')}
                icon={<Activity size={18} />}
                label="Activities"
              />
              <TabButton 
                active={activeTab === 'chats'} 
                onClick={() => setActiveTab('chats')}
                icon={<MessageCircle size={18} />}
                label="Counseling Chats"
              />
              <TabButton 
                active={activeTab === 'feedback'} 
                onClick={() => setActiveTab('feedback')}
                icon={<Star size={18} />}
                label="Feedback"
              />
            </Card>
          </aside>

          {/* Content Area */}
          <div className="flex-1">
            {activeTab === 'users' && <UserManagement />}
            {activeTab !== 'users' && <ContentManagement type={activeTab} />}
          </div>
        </div>
      </main>
    </div>
  );
}

function TabButton({ active, onClick, icon, label }) {
  return (
    <button
      onClick={onClick}
      className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
        active 
          ? 'bg-indigo-50 text-indigo-600' 
          : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
      }`}
    >
      {icon}
      {label}
    </button>
  );
}

function UserManagement() {
  const [users, setUsers] = useState([
    { id: '1', name: 'John Admin', email: 'admin@example.com', role: 'admin', joined: '2024-01-15' },
    { id: '2', name: 'Jane Doe', email: 'jane@example.com', role: 'user', joined: '2024-02-10' },
    { id: '3', name: 'Bob Smith', email: 'bob@example.com', role: 'user', joined: '2024-03-01' },
  ]);

  const toggleRole = (id) => {
    setUsers(users.map(u => 
      u.id === id ? { ...u, role: u.role === 'admin' ? 'user' : 'admin' } : u
    ));
  };

  const deleteUser = (id) => {
    if (confirm('Are you sure you want to remove this user?')) {
      setUsers(users.filter(u => u.id !== id));
    }
  };

  return (
    <Card>
      <div className="border-b border-gray-200 px-6 py-4">
        <h2 className="font-semibold text-gray-900">Platform Users</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 text-xs font-semibold uppercase text-gray-500">
            <tr>
              <th className="px-6 py-3">User</th>
              <th className="px-6 py-3">Role</th>
              <th className="px-6 py-3">Joined</th>
              <th className="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {users.map((u) => (
              <tr key={u.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="font-medium text-gray-900">{u.name}</div>
                  <div className="text-gray-500">{u.email}</div>
                </td>
                <td className="px-6 py-4">
                  <Badge variant={u.role === 'admin' ? 'warning' : 'default'}>
                    {u.role}
                  </Badge>
                </td>
                <td className="px-6 py-4 text-gray-500">{u.joined}</td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="sm" onClick={() => toggleRole(u.id)} title="Toggle Role">
                      <Shield size={16} className={u.role === 'admin' ? 'text-amber-600' : 'text-gray-400'} />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => deleteUser(u.id)} className="text-red-500">
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

function ContentManagement({ type }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Form State
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    fetchData();
  }, [type]);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.get(`/${type}`);
      setItems(data);
    } catch (err) {
      console.error(`Error fetching ${type}:`, err);
      setError(`Failed to load ${type}. Ensure backend is running.`);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this item?')) return;
    try {
      await api.delete(`/${type}/${id}`);
      setItems(items.filter(item => item.id !== id));
    } catch (err) {
      console.error(`Error deleting item:`, err);
      alert('Failed to delete item.');
    }
  };

  const handleEdit = (item) => {
    setFormData(item);
    setEditingId(item.id);
    setIsFormOpen(true);
  };

  const handleAddNew = () => {
    setFormData({});
    setEditingId(null);
    setIsFormOpen(true);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        const updatedItem = await api.put(`/${type}/${editingId}`, formData);
        setItems(items.map(item => item.id === editingId ? updatedItem : item));
      } else {
        const newItem = await api.post(`/${type}`, formData);
        setItems([newItem, ...items]);
      }
      setIsFormOpen(false);
    } catch (err) {
      console.error('Error saving item:', err);
      alert('Failed to save item.');
    }
  };

  const getTitle = () => {
    if (type === 'resources') return 'Resources';
    if (type === 'jobs') return 'Job Listings';
    if (type === 'forum_posts') return 'Forum Posts';
    if (type === 'platform_updates') return 'Platform Updates';
    if (type === 'activities') return 'Activities';
    if (type === 'chats') return 'Counseling Chats';
    if (type === 'feedback') return 'Feedback';
    return type;
  };

  if (loading) {
    return (
      <Card className="p-12 flex justify-center items-center">
        <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="p-12 text-center text-red-500">
        <p>{error}</p>
        <Button onClick={fetchData} className="mt-4">Retry</Button>
      </Card>
    );
  }

  return (
    <Card>
      <div className="border-b border-gray-200 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <h2 className="font-semibold text-gray-900">{getTitle()} Management</h2>
          <Badge variant="primary">{items.length} Total</Badge>
        </div>
        <Button onClick={handleAddNew} size="sm">Add New</Button>
      </div>

      {isFormOpen && (
        <div className="p-6 border-b border-gray-200 bg-gray-50">
          <h3 className="text-lg font-medium mb-4">{editingId ? 'Edit Item' : 'Add New Item'}</h3>
          <form onSubmit={handleFormSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Title / Content / Message</label>
              <Input 
                required
                value={formData.title || formData.content || formData.company || formData.message || formData.action || ''}
                onChange={(e) => {
                  // Guess the primary field based on type
                  const field = type === 'jobs' ? 'company' : 
                                type === 'forum_posts' ? 'content' : 
                                type === 'chats' ? 'message' : 
                                type === 'activities' ? 'action' : 'title';
                  setFormData({...formData, [field]: e.target.value});
                }}
                placeholder="Enter main content..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description / Details (Optional)</label>
              <Input 
                value={formData.description || ''}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                placeholder="Enter description..."
              />
            </div>
            <div className="flex gap-2 justify-end">
              <Button type="button" variant="outline" onClick={() => setIsFormOpen(false)}>Cancel</Button>
              <Button type="submit">{editingId ? 'Save Changes' : 'Create'}</Button>
            </div>
          </form>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 text-xs font-semibold uppercase text-gray-500">
            <tr>
              <th className="px-6 py-3">Title / Content</th>
              <th className="px-6 py-3">Created At</th>
              <th className="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {items.length === 0 ? (
              <tr>
                <td colSpan="3" className="px-6 py-8 text-center text-gray-500">
                  No items found.
                </td>
              </tr>
            ) : (
              items.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-900 truncate max-w-md">
                      {item.title || item.content || item.company || item.message || item.action || 'Untitled'}
                    </div>
                    {item.description && (
                      <div className="text-gray-500 truncate max-w-md text-xs mt-1">
                        {item.description}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 text-gray-500">
                    {new Date(item.created_at).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="sm" onClick={() => handleEdit(item)} className="text-indigo-600 hover:bg-indigo-50">
                        <Edit2 size={16} />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleDelete(item.id)} className="text-red-500 hover:bg-red-50">
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
