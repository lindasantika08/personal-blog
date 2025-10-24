import React, { useState, useEffect, useCallback } from 'react';
import { Pencil, Trash2, Plus, Home, Lock, LogOut, Eye } from 'lucide-react';

// Separated Components untuk menghindari re-definition
const HomePage = ({ articles, loading, formatDate, viewArticle }) => (
  <div className="max-w-4xl mx-auto">
    <div className="text-center mb-12">
      <h1 className="text-5xl font-bold text-gray-900 mb-4">My Personal Blog</h1>
      <p className="text-xl text-gray-600">Thoughts, stories and ideas</p>
    </div>

    {loading ? (
      <div className="text-center py-12">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    ) : articles.length === 0 ? (
      <div className="text-center py-12 bg-gray-50 rounded-lg">
        <p className="text-gray-500 text-lg">No articles published yet.</p>
      </div>
    ) : (
      <div className="grid gap-6">
        {articles.map(article => (
          <div key={article.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">{article.title}</h2>
            <p className="text-gray-500 text-sm mb-4">{formatDate(article.date)}</p>
            <p className="text-gray-700 mb-4 line-clamp-3">
              {article.content.substring(0, 200)}...
            </p>
            <button
              onClick={() => viewArticle(article)}
              className="text-indigo-600 hover:text-indigo-700 font-medium flex items-center gap-2"
            >
              Read More <Eye className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    )}
  </div>
);

const ArticlePage = ({ selectedArticle, formatDate, setCurrentView }) => (
  <div className="max-w-3xl mx-auto">
    <button
      onClick={() => setCurrentView('home')}
      className="text-indigo-600 hover:text-indigo-700 mb-6 flex items-center gap-2"
    >
      ← Back to Home
    </button>
    <article className="bg-white rounded-lg shadow-md p-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">{selectedArticle.title}</h1>
      <p className="text-gray-500 mb-8">{formatDate(selectedArticle.date)}</p>
      <div className="prose max-w-none text-gray-700 whitespace-pre-wrap">
        {selectedArticle.content}
      </div>
    </article>
  </div>
);

const LoginPage = ({ loginForm, setLoginForm, handleLogin, setCurrentView }) => (
  <div className="max-w-md mx-auto">
    <div className="bg-white rounded-lg shadow-md p-8">
      <div className="text-center mb-6">
        <Lock className="w-12 h-12 text-indigo-600 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900">Admin Login</h2>
        <p className="text-gray-600 mt-2">Enter your credentials to continue</p>
      </div>
      <form onSubmit={handleLogin}>
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">Username</label>
          <input
            type="text"
            value={loginForm.username}
            onChange={(e) => setLoginForm(prev => ({ ...prev, username: e.target.value }))}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            required
            autoComplete="username"
          />
        </div>
        <div className="mb-6">
          <label className="block text-gray-700 font-medium mb-2">Password</label>
          <input
            type="password"
            value={loginForm.password}
            onChange={(e) => setLoginForm(prev => ({ ...prev, password: e.target.value }))}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            required
            autoComplete="current-password"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium"
        >
          Login
        </button>
        <p className="text-sm text-gray-500 text-center mt-4">
          Demo: admin / admin123
        </p>
      </form>
      <button
        onClick={() => setCurrentView('home')}
        className="w-full mt-4 text-gray-600 hover:text-gray-700"
      >
        Back to Home
      </button>
    </div>
  </div>
);

const Dashboard = ({ articles, formatDate, startEdit, handleDeleteArticle, setCurrentView }) => (
  <div className="max-w-6xl mx-auto">
    <div className="flex justify-between items-center mb-8">
      <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
      <button
        onClick={() => setCurrentView('add')}
        className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors flex items-center gap-2"
      >
        <Plus className="w-5 h-5" /> New Article
      </button>
    </div>

    {articles.length === 0 ? (
      <div className="text-center py-12 bg-gray-50 rounded-lg">
        <p className="text-gray-500 text-lg">No articles yet. Create your first one!</p>
      </div>
    ) : (
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {articles.map(article => (
              <tr key={article.id}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{article.title}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-500">{formatDate(article.date)}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button
                    onClick={() => startEdit(article)}
                    className="text-indigo-600 hover:text-indigo-900 mr-4"
                  >
                    <Pencil className="w-4 h-4 inline" />
                  </button>
                  <button
                    onClick={() => handleDeleteArticle(article.id)}
                    className="text-red-600 hover:text-red-900"
                  >
                    <Trash2 className="w-4 h-4 inline" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}
  </div>
);

const ArticleForm = ({ isEdit, editForm, setEditForm, handleSubmit, setCurrentView }) => (
  <div className="max-w-3xl mx-auto">
    <h1 className="text-3xl font-bold text-gray-900 mb-8">
      {isEdit ? 'Edit Article' : 'Add New Article'}
    </h1>
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-8">
      <div className="mb-6">
        <label className="block text-gray-700 font-medium mb-2">Title</label>
        <input
          type="text"
          value={editForm.title}
          onChange={(e) => setEditForm(prev => ({ ...prev, title: e.target.value }))}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          required
          autoComplete="off"
        />
      </div>
      <div className="mb-6">
        <label className="block text-gray-700 font-medium mb-2">Content</label>
        <textarea
          value={editForm.content}
          onChange={(e) => setEditForm(prev => ({ ...prev, content: e.target.value }))}
          rows="12"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          required
          autoComplete="off"
        />
      </div>
      <div className="flex gap-4">
        <button
          type="submit"
          className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
        >
          {isEdit ? 'Update Article' : 'Publish Article'}
        </button>
        <button
          type="button"
          onClick={() => {
            setEditForm({ title: '', content: '', id: null });
            setCurrentView('dashboard');
          }}
          className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400 transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  </div>
);

const PersonalBlog = () => {
  const [articles, setArticles] = useState([]);
  const [currentView, setCurrentView] = useState('home');
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [editForm, setEditForm] = useState({ title: '', content: '', id: null });
  const [loading, setLoading] = useState(true);

  // Load articles from storage
  useEffect(() => {
    loadArticles();
  }, []);

  const loadArticles = async () => {
    try {
      const keys = await window.storage.list('article:');
      if (keys && keys.keys) {
        const loadedArticles = [];
        for (const key of keys.keys) {
          try {
            const result = await window.storage.get(key);
            if (result) {
              loadedArticles.push(JSON.parse(result.value));
            }
          } catch (err) {
            console.log('Article not found:', key);
          }
        }
        loadedArticles.sort((a, b) => new Date(b.date) - new Date(a.date));
        setArticles(loadedArticles);
      }
    } catch (error) {
      console.log('No articles yet');
    }
    setLoading(false);
  };

  const handleLogin = useCallback((e) => {
    e.preventDefault();
    if (loginForm.username === 'admin' && loginForm.password === 'admin123') {
      setIsAdmin(true);
      setCurrentView('dashboard');
      setLoginForm({ username: '', password: '' });
    } else {
      alert('Invalid credentials! Try username: admin, password: admin123');
    }
  }, [loginForm.username, loginForm.password]);

  const handleLogout = useCallback(() => {
    setIsAdmin(false);
    setCurrentView('home');
  }, []);

  const handleAddArticle = useCallback(async (e) => {
    e.preventDefault();
    const newArticle = {
      id: Date.now().toString(),
      title: editForm.title,
      content: editForm.content,
      date: new Date().toISOString()
    };

    try {
      await window.storage.set(`article:${newArticle.id}`, JSON.stringify(newArticle));
      await loadArticles();
      setEditForm({ title: '', content: '', id: null });
      setCurrentView('dashboard');
    } catch (error) {
      console.error('Error saving article:', error);
      alert('Failed to save article: ' + error.message);
    }
  }, [editForm.title, editForm.content]);

  const handleEditArticle = useCallback(async (e) => {
    e.preventDefault();
    const updatedArticle = {
      id: editForm.id,
      title: editForm.title,
      content: editForm.content,
      date: articles.find(a => a.id === editForm.id)?.date || new Date().toISOString()
    };

    try {
      await window.storage.set(`article:${editForm.id}`, JSON.stringify(updatedArticle));
      await loadArticles();
      setEditForm({ title: '', content: '', id: null });
      setCurrentView('dashboard');
    } catch (error) {
      console.error('Error updating article:', error);
      alert('Failed to update article: ' + error.message);
    }
  }, [editForm.id, editForm.title, editForm.content, articles]);

  const handleDeleteArticle = useCallback(async (id) => {
    if (window.confirm('Are you sure you want to delete this article?')) {
      try {
        await window.storage.delete(`article:${id}`);
        await loadArticles();
      } catch (error) {
        console.error('Error deleting article:', error);
        alert('Failed to delete article: ' + error.message);
      }
    }
  }, []);

  const startEdit = useCallback((article) => {
    setEditForm({ title: article.title, content: article.content, id: article.id });
    setCurrentView('edit');
  }, []);

  const viewArticle = useCallback((article) => {
    setSelectedArticle(article);
    setCurrentView('article');
  }, []);

  const formatDate = useCallback((dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }, []);

  const handleArticleFormSubmit = useCallback((e, isEdit) => {
    if (isEdit) {
      handleEditArticle(e);
    } else {
      handleAddArticle(e);
    }
  }, [handleEditArticle, handleAddArticle]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <button
            onClick={() => setCurrentView('home')}
            className="text-2xl font-bold text-indigo-600 flex items-center gap-2"
          >
            <Home className="w-6 h-6" /> My Blog
          </button>
          <div className="flex items-center gap-4">
            {!isAdmin ? (
              <button
                onClick={() => setCurrentView('login')}
                className="text-gray-600 hover:text-indigo-600 flex items-center gap-2"
              >
                <Lock className="w-4 h-4" /> Admin Login
              </button>
            ) : (
              <>
                <button
                  onClick={() => setCurrentView('dashboard')}
                  className="text-gray-600 hover:text-indigo-600"
                >
                  Dashboard
                </button>
                <button
                  onClick={handleLogout}
                  className="text-gray-600 hover:text-red-600 flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" /> Logout
                </button>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="py-12 px-4">
        {currentView === 'home' && <HomePage 
          articles={articles}
          loading={loading}
          formatDate={formatDate}
          viewArticle={viewArticle}
        />}
        {currentView === 'article' && selectedArticle && <ArticlePage 
          selectedArticle={selectedArticle}
          formatDate={formatDate}
          setCurrentView={setCurrentView}
        />}
        {currentView === 'login' && <LoginPage 
          loginForm={loginForm}
          setLoginForm={setLoginForm}
          handleLogin={handleLogin}
          setCurrentView={setCurrentView}
        />}
        {currentView === 'dashboard' && isAdmin && <Dashboard 
          articles={articles}
          formatDate={formatDate}
          startEdit={startEdit}
          handleDeleteArticle={handleDeleteArticle}
          setCurrentView={setCurrentView}
        />}
        {currentView === 'add' && isAdmin && <ArticleForm 
          isEdit={false}
          editForm={editForm}
          setEditForm={setEditForm}
          handleSubmit={(e) => handleArticleFormSubmit(e, false)}
          setCurrentView={setCurrentView}
        />}
        {currentView === 'edit' && isAdmin && <ArticleForm 
          isEdit={true}
          editForm={editForm}
          setEditForm={setEditForm}
          handleSubmit={(e) => handleArticleFormSubmit(e, true)}
          setCurrentView={setCurrentView}
        />}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-20">
        <div className="max-w-6xl mx-auto px-4 py-6 text-center text-gray-600">
          <p>© 2025 My Personal Blog. Built with React.</p>
        </div>
      </footer>
    </div>
  );
};

export default PersonalBlog;