import React, { useState } from "react";
import Navbar from "../components/Navbar";
import api from "../api";

function Profile() {
    const firstName = localStorage.getItem("first_name") || "User";
    const lastName = localStorage.getItem("last_name") || "";
    const email = localStorage.getItem("email") || "Not provided";
    const [avatar, setAvatar] = useState(localStorage.getItem("avatar") || null);

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append("avatar", file);

        try {
            // Updated to match your Django urls.py
            const res = await api.patch("/api/profile/avatar/", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });
            const newAvatarUrl = res.data.avatar;
            setAvatar(newAvatarUrl);
            localStorage.setItem("avatar", newAvatarUrl);
            alert("Profile picture updated!");
        } catch (error) {
            console.error("Upload failed", error);
            alert("Failed to update avatar.");
        }
    };

    return (
        <div className="min-h-screen bg-slate-50">
            <div className="max-w-2xl mx-auto pt-20 px-6">
                <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8 text-left">
                    <h1 className="text-2xl font-bold text-slate-900 mb-8">Account Settings</h1>
                    
                    <div className="flex items-center gap-6 pb-8 border-b border-slate-100 mb-8">
                        <div 
                            className="relative h-24 w-24 rounded-full bg-blue-600 flex items-center justify-center text-white text-3xl font-bold uppercase cursor-pointer overflow-hidden group"
                            onClick={() => document.getElementById("avatarInput").click()}
                        >
                            {avatar ? (
                                <img src={avatar} alt="Profile" className="h-full w-full object-cover" />
                            ) : (
                                firstName[0]
                            )}
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <span className="text-xs text-white">Change</span>
                            </div>
                        </div>
                        <input 
                            type="file" 
                            id="avatarInput" 
                            className="hidden" 
                            accept="image/*" 
                            onChange={handleImageUpload} 
                        />
                        <div>
                            <h2 className="text-xl font-bold text-slate-800">{firstName} {lastName}</h2>
                            <p className="text-slate-500">{email}</p>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-xs font-bold text-slate-400 uppercase">First Name</label>
                                <div className="p-3 bg-slate-50 border rounded-lg mt-1">{firstName}</div>
                            </div>
                            <div>
                                <label className="text-xs font-bold text-slate-400 uppercase">Last Name</label>
                                <div className="p-3 bg-slate-50 border rounded-lg mt-1">{lastName}</div>
                            </div>
                        </div>
                        <div>
                            <label className="text-xs font-bold text-slate-400 uppercase">Email</label>
                            <div className="p-3 bg-slate-50 border rounded-lg mt-1">{email}</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Profile;