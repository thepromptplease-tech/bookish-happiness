import React, { useEffect, useState } from 'react';
import { DollarSign, TrendingUp, AlertCircle, Calendar } from 'lucide-react';
import { mockApi } from '../../shared/services/mockDb';
import { PayoutItem } from '../../shared/types';

export const Earnings: React.FC = () => {
    const [payouts, setPayouts] = useState<PayoutItem[]>([]);

    useEffect(() => {
        mockApi.getAnalytics().then(res => setPayouts(res.payouts));
    }, []);

    return (
        <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold dark:text-white">Earnings & Payouts</h1>
                <div className="text-sm text-gray-500">Payout ID: #U-102938</div>
            </div>

            {/* Alert */}
            <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700 p-4 rounded-lg flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 mt-0.5 flex-shrink-0" />
                <div>
                    <p className="text-sm font-bold text-yellow-800 dark:text-yellow-200">Phase-1 Beta Note</p>
                    <p className="text-sm text-yellow-700 dark:text-yellow-300/80">
                        Earnings tracking is live conceptually. Payouts displayed below are simulated. Real payment integration coming in Phase-2.
                    </p>
                </div>
            </div>

            {/* Hero Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-neutral-surface p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
                    <p className="text-gray-500 text-sm font-medium uppercase mb-2">Available Balance</p>
                    <div className="flex items-center gap-1 text-3xl font-bold text-gray-900 dark:text-white">
                        <DollarSign className="w-6 h-6 text-gray-400" />
                        420.50
                    </div>
                    <div className="mt-4 flex gap-2">
                        <button className="flex-1 py-2 bg-neutral-dark text-white dark:bg-white dark:text-black rounded-lg text-sm font-medium hover:opacity-90 transition">
                            Withdraw
                        </button>
                        <button className="px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800">
                            ...
                        </button>
                    </div>
                </div>

                <div className="bg-white dark:bg-neutral-surface p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
                    <p className="text-gray-500 text-sm font-medium uppercase mb-2">Lifetime Earnings</p>
                    <div className="flex items-center gap-1 text-3xl font-bold text-gray-900 dark:text-white">
                        <DollarSign className="w-6 h-6 text-gray-400" />
                        1,250.00
                    </div>
                    <p className="text-xs text-green-500 mt-2 flex items-center"><TrendingUp className="w-3 h-3 mr-1" /> Top 15% of creators</p>
                </div>

                <div className="bg-white dark:bg-neutral-surface p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
                    <p className="text-gray-500 text-sm font-medium uppercase mb-2">Next Payout</p>
                    <div className="flex items-center gap-1 text-3xl font-bold text-gray-900 dark:text-white">
                        <Calendar className="w-6 h-6 text-gray-400" />
                        Nov 01
                    </div>
                    <p className="text-xs text-gray-400 mt-2">Auto-scheduled (Net-30)</p>
                </div>
            </div>

            {/* Detailed Table */}
            <div className="bg-white dark:bg-neutral-surface rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden shadow-sm">
                <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                    <h3 className="font-bold dark:text-white">Payout History</h3>
                    <button className="text-sm text-primary-blue hover:underline">Download CSV</button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-50 dark:bg-gray-800 text-gray-500">
                            <tr>
                                <th className="px-6 py-3 font-medium">Date</th>
                                <th className="px-6 py-3 font-medium">Source</th>
                                <th className="px-6 py-3 font-medium">Status</th>
                                <th className="px-6 py-3 font-medium text-right">Amount</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                            {payouts.map(p => (
                                <tr key={p.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                                    <td className="px-6 py-4 dark:text-gray-300">{p.date.replace('2023', '2025')}</td>
                                    <td className="px-6 py-4 dark:text-gray-300">{p.source}</td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${p.status === 'Paid' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                                                'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
                                            }`}>
                                            {p.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right font-medium dark:text-white">${p.amount.toFixed(2)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};