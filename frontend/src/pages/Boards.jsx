import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { boardAPI } from '../services/api';
import { toast } from '../lib/toast';

const Boards = () => {
  const [boards, setBoards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [boardName, setBoardName] = useState('');
  const [creating, setCreating] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchBoards();
  }, []);

  const fetchBoards = async () => {
    try {
      const data = await boardAPI.getAll();
      setBoards(data);
    } catch (error) {
      console.error('Failed to fetch boards:', error);
      toast.error('Failed to load boards', error.response?.data?.message || 'Please try again later');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateBoard = async (e) => {
    e.preventDefault();
    if (!boardName.trim()) {
      toast.warning('Board name required', 'Please enter a name for your board');
      return;
    }

    setCreating(true);
    try {
      const newBoard = await boardAPI.create(boardName);
      setBoards([...boards, newBoard]);
      setBoardName('');
      setShowCreateModal(false);
      toast.success('Board created!', `"${boardName}" has been created successfully`);
      navigate(`/boards/${newBoard._id}`);
    } catch (error) {
      console.error('Failed to create board:', error);
      toast.error('Failed to create board', error.response?.data?.message || 'Please try again');
    } finally {
      setCreating(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0a0f]">
        <div className="text-lg text-white">Loading boards...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f] relative">
      <nav className="glass-effect border-b border-purple-500/20 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h1 className="text-2xl font-bold text-gradient">TaskFlow</h1>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-white/80">Hi, <span className="text-purple-400 font-semibold">{user?.name}</span></span>
              <div className="h-6 w-px bg-purple-500/20"></div>
              <button
                onClick={logout}
                className="text-sm text-white/70 hover:text-white hover:bg-white/5 px-4 py-2 rounded-lg transition-all duration-200"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-4xl font-bold text-gradient mb-2">
              My Workspaces
            </h2>
            <p className="text-white/60 text-sm">Manage projects, track progress, and collaborate with your team</p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="btn-primary px-6 py-3 rounded-xl flex items-center gap-2 text-base shadow-lg hover-lift"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <span>New Board</span>
          </button>
        </div>

        {boards.length === 0 ? (
          <div className="text-center py-24">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 mb-8 border border-purple-500/30">
              <svg className="w-12 h-12 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <h3 className="text-3xl font-bold text-white mb-4">
              No boards yet
            </h3>
            <button
              onClick={() => setShowCreateModal(true)}
              className="btn-primary px-8 py-4 rounded-xl text-base shadow-lg hover-lift"
            >
              Create Your First Board
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {boards.map((board) => (
              <div
                key={board._id}
                onClick={() => navigate(`/boards/${board._id}`)}
                className="card-modern rounded-2xl p-6 cursor-pointer hover-lift group"
              >
                <div className="mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
                    {board.name}
                  </h3>
                </div>
                <div className="flex items-center gap-6 text-sm mb-6">
                  <div className="flex items-center gap-2 text-purple-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                    <span className="font-semibold">{board.lists?.length || 0}</span>
                    <span className="text-white/60">lists</span>
                  </div>
                  <div className="flex items-center gap-2 text-blue-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                    <span className="font-semibold">{board.cards?.length || 0}</span>
                    <span className="text-white/60">cards</span>
                  </div>
                </div>
                <div className="pt-4 border-t border-purple-500/20">
                  <span className="text-xs text-purple-400/70 group-hover:text-purple-300 transition-colors flex items-center gap-2">
                    Open board
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showCreateModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="glass-effect-strong rounded-3xl p-8 w-full max-w-md shadow-2xl border border-purple-500/30">
            <h3 className="text-2xl font-bold text-white mb-2">Create New Board</h3>
            <p className="text-white/50 text-sm mb-8">Give your board a name to get started</p>
            <form onSubmit={handleCreateBoard} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-white/90 mb-2">Board name</label>
                <input
                  type="text"
                  value={boardName}
                  onChange={(e) => setBoardName(e.target.value)}
                  placeholder="My Awesome Board"
                  className="input-modern w-full rounded-xl"
                  autoFocus
                />
              </div>
              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowCreateModal(false);
                    setBoardName('');
                  }}
                  className="px-5 py-2.5 text-white bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all duration-200 font-medium text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={creating || !boardName.trim()}
                  className="btn-primary px-5 py-2.5 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                >
                  {creating ? 'Creating...' : 'Create Board'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Boards;
