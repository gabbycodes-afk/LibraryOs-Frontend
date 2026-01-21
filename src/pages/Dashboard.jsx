import React, { useState, useEffect } from "react";
import api from "../api";

function Dashboard() {
    const [myBooks, setMyBooks] = useState([]);
    const [activities, setActivities] = useState([]); // State for real logs
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const [booksRes, activityRes] = await Promise.all([
                    api.get("/api/books/"),
                    api.get("/api/activity/") // Fetch from your new backend view
                ]);
                setMyBooks(booksRes.data);
                setActivities(activityRes.data);
            } catch (err) {
                console.error("Dashboard fetch failed:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchDashboardData();
    }, []);

    const addedThisWeek = myBooks.filter(book => {
        const addedDate = new Date(book.created_at);
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);
        return addedDate > weekAgo;
    }).length;

    return (
        <div className="min-h-screen bg-white">
            <main className="max-w-7xl mx-auto px-6 pt-8"> 
                <header className="mb-10">
                    <h1 className="text-4xl font-black text-slate-900 mb-2">Dashboard</h1>
                    <p className="text-slate-500 font-medium">Your reading habits at a glance.</p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
                    <div className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm flex items-center gap-4">
                        <div className="h-12 w-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 text-2xl">📚</div>
                        <div>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Books</p>
                            <p className="text-3xl font-black text-slate-900">{loading ? "..." : myBooks.length}</p>
                        </div>
                    </div>

                    <div className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm flex items-center gap-4">
                        <div className="h-12 w-12 bg-green-50 rounded-2xl flex items-center justify-center text-green-600 text-2xl">📅</div>
                        <div>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Added This Week</p>
                            <p className="text-3xl font-black text-slate-900">{loading ? "..." : addedThisWeek}</p>
                        </div>
                    </div>
                    {/* Streak and Favorites would go here */}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-12">
                    <div className="lg:col-span-2 bg-slate-50 border border-dashed border-slate-200 rounded-3xl p-12 flex items-center justify-center min-h-[400px]">
                        <p className="text-slate-400 font-bold">Chart visualization will appear here</p>
                    </div>
                    
                    <div className="bg-white border border-slate-100 rounded-3xl p-8 shadow-sm">
                        <h3 className="font-black text-slate-900 text-xl mb-6">Recent Activity</h3>
                        <div className="space-y-6">
                            {activities.length > 0 ? (
                                activities.map((log) => (
                                    <div key={log.id} className="flex gap-4">
                                        <div className="h-2 w-2 rounded-full bg-blue-500 mt-2 flex-shrink-0"></div>
                                        <div>
                                            <p className="text-sm font-bold text-slate-800">{log.action}</p>
                                            <p className="text-xs text-slate-400">{new Date(log.timestamp).toLocaleDateString()}</p>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p className="text-slate-400 text-sm italic">No recent activity found.</p>
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default Dashboard;