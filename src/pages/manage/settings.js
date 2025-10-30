import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Settings = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [avatarFile, setAvatarFile] = useState(null);
    const [currentAvatar, setCurrentAvatar] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);


    const handleFileChange = (e) => {
        setAvatarFile(e.target.files[0]);
        if (e.target.files[0]) {
            setCurrentAvatar(URL.createObjectURL(e.target.files[0]));
        }
    };

    const handleSave = async () => {
        const formData = new FormData();
        formData.append('title', title);
        formData.append('description', description);
        if (avatarFile) {
            formData.append('file', avatarFile);
        }

        try {
             await axios.post('http://localhost:3001/settings/update', formData, {
                 headers: { 'Content-Type': 'multipart/form-data' },
                 withCredentials: true,
             });
            alert('Success');
        } catch (err) {
            alert('Failure');
            console.error(err);
        }
    };


    return (
        <div className="p-4 p-md-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="fw-bold">System Settings</h2>
                <button className="btn btn-primary" onClick={handleSave}>
                    <i className="bi bi-check-lg me-2"></i>Save Settings
                </button>
            </div>

            <div className="card shadow-sm border-0">
                <div className="card-body p-4">
                    <form>
                        <div className="mb-4">
                            <label htmlFor="blogTitle" className="form-label fs-5">Homepage Title</label>
                            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="form-control form-control-lg" id="blogTitle" placeholder="您的博客标题" />
                        </div>

                        <div className="mb-4">
                            <label htmlFor="blogDescription" className="form-label fs-5">Introduction</label>
                            <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="form-control" id="blogDescription" rows="5" placeholder="简单介绍一下您的博客..."></textarea>
                        </div>

                        <div className="mt-4">
                            <label htmlFor="blogAvatar" className="form-label fs-5">Photo</label>
                            {currentAvatar && <img src={currentAvatar} alt="Current Avatar" className="img-fluid rounded-circle mb-3" style={{ width: '150px', height: '150px', objectFit: 'cover' }} />}
                            <input className="form-control" type="file" id="blogAvatar" onChange={handleFileChange} accept="image/*" />
                            <div className="form-text">Please upload a photo with a proportion of 1:1</div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Settings;
