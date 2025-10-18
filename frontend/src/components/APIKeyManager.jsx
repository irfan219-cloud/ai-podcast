import { useState } from 'react';
import { motion } from 'framer-motion';
import { Key, Copy, Plus, Trash2, Eye, EyeOff, Check } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { v4 as uuidv4 } from 'uuid';
import toast from 'react-hot-toast';

const APIKeyManager = () => {
  const { theme } = useTheme();
  const [apiKeys, setApiKeys] = useState([
    {
      id: '1',
      name: 'Production Key',
      key: 'pk_live_' + uuidv4().substring(0, 32),
      created: new Date().toISOString(),
      lastUsed: new Date().toISOString(),
      requests: 1234,
      visible: false
    }
  ]);

  const generateKey = () => {
    const newKey = {
      id: uuidv4(),
      name: `API Key ${apiKeys.length + 1}`,
      key: 'pk_live_' + uuidv4().substring(0, 32),
      created: new Date().toISOString(),
      lastUsed: null,
      requests: 0,
      visible: false
    };
    setApiKeys([...apiKeys, newKey]);
    toast.success('New API key generated!');
  };

  const copyKey = (key) => {
    navigator.clipboard.writeText(key);
    toast.success('API key copied to clipboard!');
  };

  const toggleVisibility = (id) => {
    setApiKeys(apiKeys.map(k => 
      k.id === id ? { ...k, visible: !k.visible } : k
    ));
  };

  const deleteKey = (id) => {
    setApiKeys(apiKeys.filter(k => k.id !== id));
    toast.success('API key deleted');
  };

  const maskKey = (key) => {
    return key.substring(0, 12) + '••••••••••••••••' + key.substring(key.length - 4);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className={`${theme.card} backdrop-blur-sm border ${theme.border} rounded-2xl p-6`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${theme.primary} flex items-center justify-center`}>
            <Key className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">API Keys</h3>
            <p className="text-sm text-gray-400">Manage your API access</p>
          </div>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={generateKey}
          className={`px-4 py-2 bg-gradient-to-br ${theme.primary} text-white rounded-xl font-semibold flex items-center gap-2 hover:shadow-lg transition-all`}
        >
          <Plus className="w-4 h-4" />
          Generate Key
        </motion.button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white/5 rounded-xl p-4">
          <div className="text-2xl font-bold text-white mb-1">{apiKeys.length}</div>
          <div className="text-sm text-gray-400">Total Keys</div>
        </div>
        <div className="bg-white/5 rounded-xl p-4">
          <div className="text-2xl font-bold text-white mb-1">
            {apiKeys.reduce((acc, k) => acc + k.requests, 0)}
          </div>
          <div className="text-sm text-gray-400">Total Requests</div>
        </div>
        <div className="bg-white/5 rounded-xl p-4">
          <div className="text-2xl font-bold text-green-400 mb-1">Active</div>
          <div className="text-sm text-gray-400">Status</div>
        </div>
      </div>

      {/* API Keys List */}
      <div className="space-y-4">
        {apiKeys.map((apiKey, index) => (
          <motion.div
            key={apiKey.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-all"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h4 className="text-white font-semibold">{apiKey.name}</h4>
                  <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full">
                    Active
                  </span>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <code className="text-sm text-gray-300 font-mono bg-black/30 px-3 py-1 rounded">
                    {apiKey.visible ? apiKey.key : maskKey(apiKey.key)}
                  </code>
                  <button
                    onClick={() => toggleVisibility(apiKey.id)}
                    className="p-1 hover:bg-white/10 rounded transition-all"
                  >
                    {apiKey.visible ? (
                      <EyeOff className="w-4 h-4 text-gray-400" />
                    ) : (
                      <Eye className="w-4 h-4 text-gray-400" />
                    )}
                  </button>
                </div>
                <div className="flex items-center gap-4 text-xs text-gray-400">
                  <span>Created: {formatDate(apiKey.created)}</span>
                  <span>•</span>
                  <span>Requests: {apiKey.requests}</span>
                  {apiKey.lastUsed && (
                    <>
                      <span>•</span>
                      <span>Last used: {formatDate(apiKey.lastUsed)}</span>
                    </>
                  )}
                </div>
              </div>
              <div className="flex gap-2">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => copyKey(apiKey.key)}
                  className="p-2 hover:bg-white/10 rounded-lg transition-all"
                >
                  <Copy className="w-4 h-4 text-gray-400" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => deleteKey(apiKey.id)}
                  className="p-2 hover:bg-red-500/20 rounded-lg transition-all"
                >
                  <Trash2 className="w-4 h-4 text-red-400" />
                </motion.button>
              </div>
            </div>

            {/* Usage Bar */}
            <div className="mt-3">
              <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
                <span>Usage</span>
                <span>{apiKey.requests} / 10,000 requests</span>
              </div>
              <div className="h-2 bg-black/30 rounded-full overflow-hidden">
                <div
                  className={`h-full bg-gradient-to-r ${theme.primary} transition-all`}
                  style={{ width: `${(apiKey.requests / 10000) * 100}%` }}
                ></div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Info */}
      <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl">
        <div className="flex gap-3">
          <Check className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-blue-300">
            <p className="font-semibold mb-1">Keep your API keys secure!</p>
            <p className="text-blue-400">
              Never share your API keys publicly. Each key has a limit of 10,000 requests per month.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default APIKeyManager;
