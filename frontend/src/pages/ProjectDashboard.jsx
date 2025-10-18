import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    Play,
    Download,
    Trash2,
    Clock,
    Globe,
    Video,
    FileText,
    Loader2,
    Plus,
    Filter,
    Search
} from 'lucide-react';
import toast from 'react-hot-toast';

const ProjectDashboard = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/projects');
            const data = await response.json();
            setProjects(data);
        } catch (error) {
            console.error('Error fetching projects:', error);
            toast.error('Failed to load projects');
        } finally {
            setLoading(false);
        }
    };

    const deleteProject = async (id) => {
        if (!confirm('Are you sure you want to delete this project?')) return;

        try {
            const response = await fetch(`http://localhost:5000/api/projects/${id}`, {
                method: 'DELETE'
            });

            if (response.ok) {
                toast.success('Project deleted successfully');
                setProjects(projects.filter(p => p.id !== id));
            } else {
                toast.error('Failed to delete project');
            }
        } catch (error) {
            console.error('Error deleting project:', error);
            toast.error('Failed to delete project');
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'completed':
                return 'from-green-500 to-emerald-500';
            case 'processing':
                return 'from-blue-500 to-cyan-500';
            case 'failed':
                return 'from-red-500 to-pink-500';
            default:
                return 'from-gray-500 to-slate-500';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'completed':
                return '✓';
            case 'processing':
                return '⏳';
            case 'failed':
                return '✗';
            default:
                return '○';
        }
    };

    const filteredProjects = projects.filter(project => {
        const matchesFilter = filter === 'all' || project.status === filter;
        const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <Loader2 className="w-12 h-12 text-primary-600 animate-spin" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 pt-20 pb-12">
            <div className="container mx-auto px-6">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-12"
                >
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                        <div>
                            <h1 className="text-5xl font-bold text-gray-900 mb-2">My Projects</h1>
                            <p className="text-xl text-gray-600">Manage your research transformations</p>
                        </div>
                        <Link to="/create">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-6 py-3 bg-gradient-primary text-white rounded-xl font-semibold shadow-lg shadow-primary-500/30 hover:shadow-xl hover:shadow-primary-500/40 transition-all flex items-center gap-2"
                            >
                                <Plus className="w-5 h-5" />
                                New Project
                            </motion.button>
                        </Link>
                    </div>
                </motion.div>

                {/* Filters and Search */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="mb-8 flex flex-col md:flex-row gap-4"
                >
                    <div className="flex-1 relative">
                        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search projects..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 shadow-sm"
                        />
                    </div>

                    <div className="flex gap-2">
                        {['all', 'completed', 'processing', 'failed'].map(status => (
                            <button
                                key={status}
                                onClick={() => setFilter(status)}
                                className={`px-6 py-3 rounded-xl font-semibold transition-all ${filter === status
                                        ? 'bg-gradient-primary text-white shadow-md'
                                        : 'bg-white text-gray-700 border border-gray-200 hover:border-primary-300 hover:bg-gray-50'
                                    }`}
                            >
                                {status.charAt(0).toUpperCase() + status.slice(1)}
                            </button>
                        ))}
                    </div>
                </motion.div>

                {/* Stats */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12"
                >
                    <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all">
                        <div className="text-blue-600 text-sm font-semibold mb-2">Total Projects</div>
                        <div className="text-4xl font-bold text-gray-900">{projects.length}</div>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all">
                        <div className="text-green-600 text-sm font-semibold mb-2">Completed</div>
                        <div className="text-4xl font-bold text-gray-900">
                            {projects.filter(p => p.status === 'completed').length}
                        </div>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all">
                        <div className="text-orange-600 text-sm font-semibold mb-2">Processing</div>
                        <div className="text-4xl font-bold text-gray-900">
                            {projects.filter(p => p.status === 'processing').length}
                        </div>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all">
                        <div className="text-primary-600 text-sm font-semibold mb-2">Languages</div>
                        <div className="text-4xl font-bold text-gray-900">
                            {projects.reduce((acc, p) => acc + (p.languages?.length || 0), 0)}
                        </div>
                    </div>
                </motion.div>

                {/* Projects Grid */}
                {filteredProjects.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="text-center py-20"
                    >
                        <FileText className="w-20 h-20 mx-auto mb-6 text-gray-300" />
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">No projects found</h3>
                        <p className="text-gray-600 mb-8">
                            {searchTerm || filter !== 'all'
                                ? 'Try adjusting your filters'
                                : 'Create your first project to get started'}
                        </p>
                        {!searchTerm && filter === 'all' && (
                            <Link to="/create">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="px-8 py-4 bg-gradient-primary text-white rounded-xl font-semibold shadow-lg shadow-primary-500/30 hover:shadow-xl hover:shadow-primary-500/40 transition-all"
                                >
                                    Create Your First Project
                                </motion.button>
                            </Link>
                        )}
                    </motion.div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredProjects.map((project, index) => (
                            <motion.div
                                key={project.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 * index }}
                                whileHover={{ y: -5 }}
                                className="bg-white border border-gray-200 rounded-2xl p-6 hover:border-primary-300 hover:shadow-lg transition-all"
                            >
                                {/* Status Badge */}
                                <div className="flex items-center justify-between mb-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${getStatusColor(project.status)} text-white flex items-center gap-1 shadow-sm`}>
                                        <span>{getStatusIcon(project.status)}</span>
                                        {project.status}
                                    </span>
                                    {project.status === 'processing' && (
                                        <Loader2 className="w-4 h-4 text-blue-400 animate-spin" />
                                    )}
                                </div>

                                {/* Title */}
                                <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
                                    {project.title}
                                </h3>

                                {/* Description */}
                                {project.description && (
                                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                                        {project.description}
                                    </p>
                                )}

                                {/* Meta Info */}
                                <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
                                    <div className="flex items-center gap-1">
                                        <Clock className="w-4 h-4" />
                                        {new Date(project.createdAt).toLocaleDateString()}
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Globe className="w-4 h-4" />
                                        {project.languages?.length || 0}
                                    </div>
                                </div>

                                {/* Languages */}
                                {project.languages && project.languages.length > 0 && (
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {project.languages.slice(0, 3).map(lang => (
                                            <span
                                                key={lang}
                                                className="px-2 py-1 bg-primary-50 text-primary-700 rounded text-xs font-medium border border-primary-200"
                                            >
                                                {lang.toUpperCase()}
                                            </span>
                                        ))}
                                        {project.languages.length > 3 && (
                                            <span className="px-2 py-1 bg-primary-50 text-primary-700 rounded text-xs font-medium border border-primary-200">
                                                +{project.languages.length - 3}
                                            </span>
                                        )}
                                    </div>
                                )}

                                {/* Actions */}
                                <div className="flex gap-2">
                                    {project.status === 'completed' && (
                                        <Link to={`/project/${project.id}`} className="flex-1">
                                            <button className="w-full px-4 py-2 bg-gradient-primary text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-primary-500/40 transition-all flex items-center justify-center gap-2">
                                                <Play className="w-4 h-4" />
                                                View
                                            </button>
                                        </Link>
                                    )}
                                    {project.status === 'processing' && (
                                        <button
                                            disabled
                                            className="flex-1 px-4 py-2 bg-blue-50 text-blue-600 border border-blue-200 rounded-lg font-semibold cursor-not-allowed flex items-center justify-center gap-2"
                                        >
                                            <Loader2 className="w-4 h-4 animate-spin" />
                                            Processing
                                        </button>
                                    )}
                                    {project.status === 'failed' && (
                                        <button
                                            onClick={() => toast.error('Project processing failed. Please try again.')}
                                            className="flex-1 px-4 py-2 bg-red-50 text-red-600 border border-red-200 rounded-lg font-semibold hover:bg-red-100 transition-all"
                                        >
                                            Retry
                                        </button>
                                    )}
                                    <button
                                        onClick={() => deleteProject(project.id)}
                                        className="px-4 py-2 bg-red-50 text-red-600 border border-red-200 rounded-lg hover:bg-red-100 transition-all"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProjectDashboard;
