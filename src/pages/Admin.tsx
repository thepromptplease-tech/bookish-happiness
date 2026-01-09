import React, { useState } from 'react';
import { Users, AlertTriangle, DollarSign, CheckSquare, XSquare, Search } from 'lucide-react';
import { Button } from '../shared/ui/Shared';

export const Admin: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'moderation' | 'users' | 'payouts'>('moderation');

    // MOCK DATA
    const flaggedPosts = [
        { id: '1', title: 'Deepfake Celeb', reason: 'Policy Violation', reporter: 'user_22', status: 'Pending' },
        { id: '2', title: 'Spam Prompt', reason: 'Spam', reporter: 'system_ai', status: 'Pending' },
    ];

    const payouts = [
        { id: 'p1', user: 'creator_mike', amount: 154.20, method: 'PayPal', status: 'Pending' },
        { id: 'p2', user: 'ai_wizard', amount: 890.00, method: 'Bank Transfer', status: 'Processing' },
    ];

    return (
        <div className="max-w-6xl mx-auto py-8 px-4">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold dark:text-white">Admin Dashboard</h1>
                <div className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-xs font-bold uppercase">
                    Super Admin
                </div>
            </div>

            <div className="flex gap-6 border-b border-gray-200 dark:border-gray-700 mb-8">
                <button onClick={() => setActiveTab('moderation')} className={`pb-4 px-2 font-medium border-b-2 ${activeTab === 'moderation' ? 'border-primary-blue text-primary-blue' : 'border-transparent text-gray-500'}`}>
                    Moderation Queue <span className="ml-2 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">2</span>
                </button>
                <button onClick={() => setActiveTab('users')} className={`pb-4 px-2 font-medium border-b-2 ${activeTab === 'users' ? 'border-primary-blue text-primary-blue' : 'border-transparent text-gray-500'}`}>
                    User Management
                </button>
                <button onClick={() => setActiveTab('payouts')} className={`pb-4 px-2 font-medium border-b-2 ${activeTab === 'payouts' ? 'border-primary-blue text-primary-blue' : 'border-transparent text-gray-500'}`}>
                    Payouts
                </button>
            </div>

            {activeTab === 'moderation' && (
                <div className="bg-white dark:bg-neutral-surface rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
                            <tr>
                                <th className="p-4 font-medium dark:text-gray-300">Post</th>
                                <th className="p-4 font-medium dark:text-gray-300">Reason</th>
                                <th className="p-4 font-medium dark:text-gray-300">Reporter</th>
                                <th className="p-4 font-medium dark:text-gray-300">AI Confidence</th>
                                <th className="p-4 font-medium dark:text-gray-300 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {flaggedPosts.map(post => (
                                <tr key={post.id} className="border-b border-gray-100 dark:border-gray-800">
                                    <td className="p-4 font-bold dark:text-white">{post.title}</td>
                                    <td className="p-4 text-red-500 font-medium">{post.reason}</td>
                                    <td className="p-4 text-gray-500">{post.reporter}</td>
                                    <td className="p-4 text-gray-500">98%</td>
                                    <td className="p-4 text-right flex justify-end gap-2">
                                        <Button size="sm" variant="secondary">Ignore</Button>
                                        <Button size="sm" variant="danger">Remove</Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {activeTab === 'payouts' && (
                <div className="bg-white dark:bg-neutral-surface rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
                            <tr>
                                <th className="p-4 font-medium dark:text-gray-300">User</th>
                                <th className="p-4 font-medium dark:text-gray-300">Amount</th>
                                <th className="p-4 font-medium dark:text-gray-300">Method</th>
                                <th className="p-4 font-medium dark:text-gray-300 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {payouts.map(p => (
                                <tr key={p.id} className="border-b border-gray-100 dark:border-gray-800">
                                    <td className="p-4 font-bold dark:text-white">@{p.user}</td>
                                    <td className="p-4 font-mono">${p.amount.toFixed(2)}</td>
                                    <td className="p-4 text-gray-500">{p.method}</td>
                                    <td className="p-4 text-right">
                                        <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white border-transparent">
                                            Mark Paid
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {activeTab === 'users' && (
                <div className="space-y-4">
                    <div className="flex gap-4">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input type="text" placeholder="Search users by handle or email..." className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-neutral-surface outline-none focus:ring-2 focus:ring-primary-blue" />
                        </div>
                        <Button>Search</Button>
                    </div>
                    <div className="p-8 text-center text-gray-500 bg-gray-50 dark:bg-gray-900 rounded-xl border border-dashed border-gray-200 dark:border-gray-800">
                        User management interface loaded. Search to edit user.
                    </div>
                </div>
            )}
        </div>
    );
};