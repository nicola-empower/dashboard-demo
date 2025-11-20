import React from 'react';
import StatWidget from './StatWidget';
import db from '../data/db.json';

const Dashboard = ({ user, onLogout }) => {
    // --- 1. New Dynamic Data for Recent Activity ---
    const activities = [
        { id: 1, title: "Project update released", time: "2 hours ago", status: "Completed" },
        { id: 2, title: "New Client Invoice", time: "4 hours ago", status: "Pending" },
        { id: 3, title: "Server Maintenance", time: "1 day ago", status: "Scheduled" }
    ];

    // --- 2. Helper Function for Status Colours ---
    const getStatusColor = (status) => {
        if (status === "Completed") return "bg-green-50 text-green-700";
        if (status === "Pending") return "bg-orange-50 text-orange-700"; // Changed to orange to match your invoices theme
        if (status === "Scheduled") return "bg-blue-50 text-blue-700";
        return "bg-gray-50 text-gray-700";
    };

    const stats = [
        {
            title: 'Tasks Completed',
            value: db.stats.tasksCompleted,
            icon: {
                component: (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                    </svg>
                ),
                bg: 'bg-blue-50',
                text: 'text-blue-600'
            },
            trend: { value: 12, isPositive: true }
        },
        {
            title: 'Client Hours',
            value: db.stats.clientHours,
            icon: {
                component: (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                ),
                bg: 'bg-purple-50',
                text: 'text-purple-600'
            },
            trend: { value: 5, isPositive: true }
        },
        {
            title: 'Pending Invoices',
            value: db.stats.pendingInvoices,
            icon: {
                component: (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                ),
                bg: 'bg-orange-50',
                text: 'text-orange-600'
            },
            trend: { value: 2, isPositive: false }
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Top Navigation */}
            <nav className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between sticky top-0 z-10">
                <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                    </div>
                    <span className="text-xl font-bold text-gray-900">DashBoard</span>
                </div>

                <div className="flex items-center space-x-6">
                    <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-sm">
                            {user.name.charAt(0)}
                        </div>
                        <span className="text-sm font-medium text-gray-700">{user.name}</span>
                    </div>
                    <button
                        onClick={onLogout}
                        className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
                    >
                        Logout
                    </button>
                </div>
            </nav>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-8 py-8">
                <header className="mb-8">
                    <h1 className="text-2xl font-bold text-gray-900">Overview</h1>
                    <p className="text-gray-500 mt-1">Here's what's happening with your projects today.</p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    {stats.map((stat, index) => (
                        <StatWidget key={index} {...stat} />
                    ))}
                </div>

                {/* Recent Activity Section - UPGRADED */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <h2 className="text-lg font-bold text-gray-900 mb-4">Recent Activity</h2>
                    <div className="space-y-4">
                        {/* Instead of mapping [1,2,3], we map the actual data objects */}
                        {activities.map((activity) => (
                            <div key={activity.id} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                                <div className="flex items-center space-x-4">
                                    {/* Dynamic dot color: Green if completed, otherwise Indigo */}
                                    <div className={`w-2 h-2 rounded-full ${activity.status === 'Completed' ? 'bg-green-500' : 'bg-indigo-500'}`}></div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                                        <p className="text-xs text-gray-500">{activity.time}</p>
                                    </div>
                                </div>
                                {/* Dynamic Badge Color */}
                                <span className={`text-xs font-medium px-2 py-1 rounded-full ${getStatusColor(activity.status)}`}>
                                    {activity.status}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;