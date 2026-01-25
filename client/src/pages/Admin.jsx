import { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import { contactAPI, projectsAPI } from '../utils/api';

function Admin() {
    const [adminKey, setAdminKey] = useState('');
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [messages, setMessages] = useState([]);
    const [projects, setProjects] = useState([]);
    const [activeTab, setActiveTab] = useState('messages');

    // Project form state
    const [newProject, setNewProject] = useState({
        name: '',
        description: '',
        icon: '',
        tags: ''
    });

    const checkKey = () => {
        // Simple client-side key check as requested
        if (adminKey === 'admin123' || adminKey === import.meta.env.VITE_ADMIN_KEY) {
            setIsAuthenticated(true);
            fetchMessages();
            fetchProjects();
            toast.success('Welcome Admin!');
        } else {
            toast.error('Invalid Admin Key');
        }
    };

    const fetchMessages = async () => {
        try {
            const response = await contactAPI.getAll({
                headers: { 'x-admin-key': adminKey }
            });
            setMessages(response.data);
        } catch (error) {
            console.error('Error fetching messages:', error);
            toast.error('Failed to load messages');
        }
    };

    const fetchProjects = async () => {
        try {
            const response = await projectsAPI.getAll();
            setProjects(response.data);
        } catch (error) {
            console.error('Error fetching projects:', error);
            toast.error('Failed to load projects');
        }
    };

    const handleProjectSubmit = async (e) => {
        e.preventDefault();
        try {
            const tagsArray = newProject.tags.split(',').map(tag => tag.trim());
            const projectData = { ...newProject, tags: tagsArray };

            await projectsAPI.create(projectData, {
                headers: { 'x-admin-key': adminKey }
            });

            toast.success('Project added successfully!');
            setNewProject({ name: '', description: '', icon: '', tags: '' });
            fetchProjects();
        } catch (error) {
            console.error('Error adding project:', error);
            toast.error('Failed to add project');
        }
    };

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen pt-24 px-4 flex items-center justify-center bg-gray-50 dark:bg-gray-900">
                <div className="max-w-md w-full bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg">
                    <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white text-center">Admin Access</h2>
                    <input
                        type="password"
                        value={adminKey}
                        onChange={(e) => setAdminKey(e.target.value)}
                        placeholder="Enter Admin Key"
                        className="w-full px-4 py-2 border rounded-lg mb-4 bg-gray-50 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    />
                    <button
                        onClick={checkKey}
                        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-300"
                    >
                        Login
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-24 px-4 max-w-7xl mx-auto bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white">
            <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

            <div className="flex space-x-4 mb-8">
                <button
                    onClick={() => setActiveTab('messages')}
                    className={`px-4 py-2 rounded-lg ${activeTab === 'messages' ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}
                >
                    Messages
                </button>
                <button
                    onClick={() => setActiveTab('projects')}
                    className={`px-4 py-2 rounded-lg ${activeTab === 'projects' ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}
                >
                    Management Projects
                </button>
                <button
                    onClick={() => setIsAuthenticated(false)}
                    className="px-4 py-2 rounded-lg bg-red-500 text-white ml-auto"
                >
                    Logout
                </button>
            </div>

            {activeTab === 'messages' ? (
                <div className="space-y-4">
                    <h2 className="text-2xl font-semibold mb-4">Contact Messages</h2>
                    {messages.length === 0 ? (
                        <p>No messages found.</p>
                    ) : (
                        <div className="grid gap-4">
                            {messages.map((msg) => (
                                <div key={msg.id} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="font-bold text-lg">{msg.name}</h3>
                                        <span className="text-sm text-gray-500">{new Date(msg.created_at).toLocaleString()}</span>
                                    </div>
                                    <p className="text-blue-600 mb-2">{msg.email}</p>
                                    <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap mb-4">{msg.message}</p>
                                    <div className="flex flex-wrap gap-4 text-xs text-gray-400 border-t pt-2 dark:border-gray-700/50">
                                        <div className="flex items-center gap-1">
                                            <span>🌐</span> {msg.ip_address || 'Unknown IP'}
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <span>📱</span> <span className="truncate max-w-[300px]" title={msg.user_agent}>{msg.user_agent || 'Unknown Browser'}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div>
                        <h2 className="text-2xl font-semibold mb-4">Existing Projects</h2>
                        <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
                            {projects.length === 0 ? (
                                <p>No projects available.</p>
                            ) : (
                                projects.map((project) => (
                                    <div key={project.id} className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow border-l-4 border-blue-500">
                                        <div className="flex items-center gap-3 mb-2">
                                            <span className="text-2xl">{project.icon}</span>
                                            <h3 className="font-bold">{project.name}</h3>
                                        </div>
                                        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">{project.description}</p>
                                        <div className="mt-2 flex flex-wrap gap-1">
                                            {project.tags && project.tags.map((tag, i) => (
                                                <span key={i} className="px-2 py-0.5 text-[10px] bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    <div>
                        <h2 className="text-2xl font-semibold mb-4">Add Professional Project</h2>
                        <form onSubmit={handleProjectSubmit} className="space-y-4 bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                            <div>
                                <label className="block mb-1">Project Name</label>
                                <input
                                    type="text"
                                    value={newProject.name}
                                    onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
                                    className="w-full px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block mb-1">Description</label>
                                <textarea
                                    value={newProject.description}
                                    onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                                    className="w-full px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
                                    rows="4"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block mb-1">Icon (Emoji)</label>
                                <input
                                    type="text"
                                    value={newProject.icon}
                                    onChange={(e) => setNewProject({ ...newProject, icon: e.target.value })}
                                    placeholder="e.g., 🚀"
                                    className="w-full px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
                                />
                            </div>
                            <div>
                                <label className="block mb-1">Tags (comma separated)</label>
                                <input
                                    type="text"
                                    value={newProject.tags}
                                    onChange={(e) => setNewProject({ ...newProject, tags: e.target.value })}
                                    placeholder="React, Node.js, SQL"
                                    className="w-full px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
                            >
                                Add Project
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Admin;
