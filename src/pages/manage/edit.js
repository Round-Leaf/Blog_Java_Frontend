import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const EditArticle = () => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [file, setFile] = useState(null);
    const [currentCover, setCurrentCover] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { id } = useParams();
    const { isLoggedIn, username, isLoading, token } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchArticle = async () => {
            try {
                const response = await axios.get(`http://localhost:3001/article/get?id=${id}`, {
                    withCredentials: true,
                });
                // Backend returns an array, take the first element
                const article = response.data.data;
                if (article) {
                    setTitle(article.title);
                    setContent(article.content);
                    setCurrentCover(article.imageUrl);
                } else {
                    setError('Article not found.');
                }
            } catch (err) {
                setError('Failed to load the article. Please try again later.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchArticle();
    }, [id]);

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    const handleUpdate = async () => {
        const formData = new FormData();
        formData.append('title', title);
        formData.append('content', content);
        formData.append("id", id);
        if (file) {
            formData.append('file', file);
        }
        try {
            // Assume the backend has an update endpoint at /article/update
            await axios.post(`http://localhost:3001/article/update`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    'Authorization': token
                },
                withCredentials: true,
            });
            alert('Article updated successfully!');
            navigate('/manage/myArticle'); // Redirect to article list after update
        } catch (err) {
            alert('Failed to update the article!');
            console.error(err);
        }
    };

    if (loading) return <div className="p-4"><p>Loading article...</p></div>;
    if (error) return <div className="p-4 alert alert-danger">{error}</div>;

    return (
        <div className="p-4 p-md-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="fw-bold">Edit Article</h2>
                <button className="btn btn-primary" onClick={handleUpdate}>
                    <i className="bi bi-check-lg me-2"></i>Update Article
                </button>
            </div>
            <div className="card shadow-sm border-0">
                <div className="card-body p-4">
                    <form>
                        <div className="mb-4">
                            <label htmlFor="articleTitle" className="form-label fs-5">Article Title</label>
                            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="form-control form-control-lg" id="articleTitle" placeholder="Enter your article title..." />
                        </div>
                        <div className="mb-4">
                            <label htmlFor="articleContent" className="form-label fs-5">Article Content</label>
                            <textarea value={content} onChange={(e) => setContent(e.target.value)} className="form-control" id="articleContent" rows="15" placeholder="Start your writing journey here... (Markdown supported)"></textarea>
                        </div>
                        <div className="mt-4">
                            <label htmlFor="articleCover" className="form-label fs-5">Update Cover</label>
                            {currentCover && <img src={currentCover} alt="Current cover" className="img-fluid rounded mb-3" style={{ maxHeight: '200px' }} />}
                            <input className="form-control" type="file" id="articleCover" onChange={handleFileChange} />
                            <div className="form-text">Recommended to upload a 16:9 aspect ratio image for best display. No file selected means the cover will not be updated.</div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default EditArticle;
