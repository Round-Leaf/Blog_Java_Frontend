import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const MyArticle = () => {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchArticles = async () => {
            try {
                // Assume the backend provides a /my-articles endpoint to fetch the current user's articles
                const user = JSON.parse(localStorage.getItem("user"));
                const token = user.token;
                const response = await axios.get('http://localhost:3001/article/my', {
                    headers: { "Authorization": token }
                });
                setArticles(response.data.data);
            } catch (err) {
                setError('Failed to fetch articles. Please try again later.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchArticles();
    }, []);

    const handleDelete = async (articleId) => {
        if (window.confirm('Are you sure you want to delete this article?')) {
            try {
                await axios.delete(`http://localhost:3001/articles/${articleId}`, {
                    withCredentials: true,
                });
                // Remove the deleted article from the list
                setArticles(articles.filter(article => article._id !== articleId));
            } catch (err) {
                alert('Failed to delete the article!');
                console.error(err);
            }
        }
    };

    if (loading) return <div className="p-4"><p>Loading articles...</p></div>;
    if (error) return <div className="p-4 alert alert-danger">{error}</div>;

    return (
        <div className="p-4 p-md-5">
            <h2 className="fw-bold mb-4">My Articles</h2>
            <div className="card shadow-sm border-0">
                <div className="card-body">
                    <table className="table table-hover align-middle">
                        <thead className="table-light">
                            <tr>
                                <th scope="col">Title</th>
                                <th scope="col">Publish Date</th>
                                <th scope="col">Status</th>
                                <th scope="col" className="text-end">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {articles.length > 0 ? articles.map(article => (
                                <tr key={article.id}>
                                    <td>{article.title}</td>
                                    <td>{new Date(article.timestamp*1000).toLocaleDateString()}</td>
                                    <td><span className="badge bg-success">Published</span></td>
                                    <td className="text-end">
                                        <Link to={`/manage/edit/${article.id}`} className="btn btn-sm btn-outline-primary me-2">Edit</Link>
                                        <button onClick={() => handleDelete(article.id)} className="btn btn-sm btn-outline-danger">Delete</button>
                                    </td>
                                </tr>
                            )) : (
                                <tr><td colSpan="4" className="text-center py-5">No articles yet. Go <Link to="/manage/newArticle">publish one</Link>!</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default MyArticle;
