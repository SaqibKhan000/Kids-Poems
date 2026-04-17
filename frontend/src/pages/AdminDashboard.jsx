import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Edit, BookOpen, Music, Tag, X, Save } from 'lucide-react';

const AdminDashboard = () => {
  const [poems, setPoems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    content: '',
    category: 'Funny',
    ageGroup: 'all',
    coverImage: '',
    audioUrl: ''
  });

  useEffect(() => {
    fetchPoems();
  }, []);

  const fetchPoems = async () => {
    try {
      const { data } = await api.get('/poems');
      setPoems(data);
    } catch (error) {
      console.error('Error fetching poems:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      content: '',
      category: 'Funny',
      ageGroup: 'all',
      coverImage: '',
      audioUrl: ''
    });
    setIsAdding(false);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.keys(formData).forEach(key => {
      data.append(key, formData[key]);
    });
    
    // Add file if exists
    const fileInput = document.getElementById('coverImageFile');
    if (fileInput.files[0]) {
      data.append('coverImage', fileInput.files[0]);
    }

    try {
      if (editingId) {
        await api.put(`/poems/${editingId}`, data, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      } else {
        await api.post('/poems', data, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      }
      resetForm();
      fetchPoems();
    } catch (error) {
      alert('Error saving poem: ' + (error.response?.data?.message || error.message));
    }
  };


  const handleEdit = (poem) => {
    setFormData({
      title: poem.title,
      description: poem.description,
      content: poem.content,
      category: poem.category,
      ageGroup: poem.ageGroup || 'all',
      coverImage: poem.coverImage,
      audioUrl: poem.audioUrl || ''
    });
    setEditingId(poem._id);
    setIsAdding(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this poem?')) {
      try {
        await api.delete(`/poems/${id}`);
        fetchPoems();
      } catch (error) {
        alert('Error deleting poem');
      }
    }
  };

  return (
    <div className="pt-32 pb-20 px-4 max-w-6xl mx-auto min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h1 className="text-4xl font-bold font-comic text-gray-800">Admin Dashboard</h1>
          <p className="text-gray-500 mt-2">Manage the magical world of poems for kids</p>
        </div>
        <button 
          onClick={() => isAdding ? resetForm() : setIsAdding(true)}
          className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold shadow-lg transition-all ${
            isAdding ? 'bg-gray-100 text-gray-600 hover:bg-gray-200' : 'bg-primary text-white hover:bg-secondary'
          }`}
        >
          {isAdding ? <X size={20} /> : <Plus size={20} />}
          {isAdding ? 'Cancel' : 'Add New Poem'}
        </button>
      </div>

      <AnimatePresence>
        {isAdding && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-white rounded-3xl p-8 border border-gray-100 shadow-2xl mb-12"
          >
            <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center gap-2">
              {editingId ? <Edit size={24} className="text-secondary" /> : <Plus size={24} className="text-primary" />}
              {editingId ? 'Edit Poem' : 'Create New Poem'}
            </h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">Poem Title</label>
                <input 
                  name="title"
                  placeholder="Enter a catchy title..."
                  required
                  className="w-full p-3 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                  value={formData.title}
                  onChange={handleChange}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Category</label>
                  <select 
                    name="category"
                    className="w-full p-3 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    value={formData.category}
                    onChange={handleChange}
                  >
                    <option value="Funny">Funny</option>
                    <option value="Nature">Nature</option>
                    <option value="Animals">Animals</option>
                    <option value="Bedtime">Bedtime</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Age Group</label>
                  <select 
                    name="ageGroup"
                    className="w-full p-3 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    value={formData.ageGroup}
                    onChange={handleChange}
                  >
                    <option value="all">All Ages</option>
                    <option value="3-5">3-5 Years</option>
                    <option value="6-8">6-8 Years</option>
                    <option value="9-12">9-12 Years</option>
                  </select>
                </div>
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-sm font-bold text-gray-700">Short Description</label>
                <input 
                  name="description"
                  placeholder="A one-line teaser about the poem..."
                  required
                  className="w-full p-3 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                  value={formData.description}
                  onChange={handleChange}
                />
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-sm font-bold text-gray-700">Poem Text</label>
                <textarea 
                  name="content"
                  placeholder="Type the poem here..."
                  required
                  rows="6"
                  className="w-full p-3 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-serif whitespace-pre-wrap"
                  value={formData.content}
                  onChange={handleChange}
                ></textarea>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">Cover Image File</label>
                <input 
                  id="coverImageFile"
                  type="file"
                  accept="image/*"
                  className="w-full p-3 rounded-xl bg-gray-50 border border-gray-200 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>
              <div className="flex items-center gap-3 pt-6">
                <input 
                  type="checkbox"
                  id="generateAI"
                  name="generateAI"
                  className="w-6 h-6 rounded-lg text-primary focus:ring-primary border-gray-300 transition-all cursor-pointer"
                  checked={formData.generateAI || false}
                  onChange={(e) => setFormData({ ...formData, generateAI: e.target.checked })}
                />
                <label htmlFor="generateAI" className="font-bold text-gray-700 cursor-pointer">
                  ✨ Magic Audio (Generate AI Voice)
                </label>
              </div>

              <div className="md:col-span-2 pt-4">
                <button 
                  type="submit" 
                  className="w-full py-4 bg-green-500 text-white rounded-2xl font-bold text-lg hover:bg-green-600 transition-all shadow-lg flex items-center justify-center gap-2"
                >
                  <Save size={20} />
                  {editingId ? 'Update Poem' : 'Publish to World'}
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-100 font-bold text-gray-700 uppercase p-4">
              <tr>
                <th className="px-6 py-5">Poem</th>
                <th className="px-6 py-5">Category</th>
                <th className="px-6 py-5">Age Group</th>
                <th className="px-6 py-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {poems.map((poem) => (
                <tr key={poem._id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img 
                        src={poem.coverImage || 'https://images.unsplash.com/photo-1543004218-ee14172c7e8e?auto=format&fit=crop&q=80&w=100'} 
                        className="w-10 h-10 rounded-lg object-cover"
                        alt=""
                      />
                      <div>
                        <div className="font-bold text-gray-800">{poem.title}</div>
                        <div className="text-xs text-gray-400 truncate w-48">{poem.description}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-baby-blue/30 text-primary text-xs font-bold rounded-full">
                      {poem.category}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-medium text-gray-600">
                      {poem.ageGroup === 'all' ? 'All Ages' : `${poem.ageGroup} Years`}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button 
                        onClick={() => handleEdit(poem)}
                        className="p-2 text-blue-500 hover:bg-blue-50 rounded-xl transition-all"
                        title="Edit Poem"
                      >
                        <Edit size={20} />
                      </button>
                      <button 
                        onClick={() => handleDelete(poem._id)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-xl transition-all"
                        title="Delete Poem"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {loading && (
          <div className="p-20 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mx-auto"></div>
          </div>
        )}

        {poems.length === 0 && !loading && (
          <div className="p-20 text-center text-gray-400 italic font-comic">
            <BookOpen size={48} className="mx-auto mb-4 opacity-20" />
            No poems yet. Start adding some magic!
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
