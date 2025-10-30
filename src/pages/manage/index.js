import { BrowserRouter, Routes, Route } from 'react-router-dom'
import NewArticle from "./newArticle"
import MyArticle from "./myArticle"
import EditArticle from "./edit"; // 1. Import EditArticle component
import axios from 'axios';
import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import Settings from './settings';

// Sidebar navigation component
// Uses Bootstrap icons, need to import corresponding CSS
const Sidebar = ({ isCollapsed }) => {
    return (
        <nav id="sidebar" className={`bg-dark text-white vh-100 ${isCollapsed ? 'collapsed' : ''}`}>
            <div className="sidebar-header p-3 d-flex align-items-center">
                <Link to="/manage" className="d-flex align-items-center text-white text-decoration-none">
                <i className="bi bi-bootstrap-fill fs-4 me-2"></i>
                <h4 className={`mb-0 ${isCollapsed ? 'd-none' : ''}`}>Blog Management</h4>
                </Link>
            </div>
            <ul className="list-unstyled components p-2">
                <li>
                    <Link to="/manage/newArticle" className="d-flex align-items-center text-white text-decoration-none p-3 rounded">
                        <i className="bi bi-pencil-square fs-5"></i>
                        <span className={`ms-3 ${isCollapsed ? 'd-none' : ''}`}>Publish Article</span>
                    </Link>
                </li>
                <li>
                    <Link to="/manage/myArticle" className="d-flex align-items-center text-white text-decoration-none p-3 rounded">
                        <i className="bi bi-file-earmark-text fs-5"></i>
                        <span className={`ms-3 ${isCollapsed ? 'd-none' : ''}`}>My Articles</span>
                    </Link>
                </li>
                 <li>
                    <Link to="/manage/settings" className="d-flex align-items-center text-white text-decoration-none p-3 rounded">
                        <i className="bi bi-gear fs-5"></i>
                        <span className={`ms-3 ${isCollapsed ? 'd-none' : ''}`}>System Settings</span>
                    </Link>
                </li>
            </ul>
            {/* Modified section */}
            <style jsx>{`
                #sidebar {
                    min-width: 250px;
                    max-width: 250px;
                    transition: all 0.3s;
                    /* New style, make sidebar fixed */
                    position: sticky;
                    top: 0;
                    align-self: flex-start; /* Ensure sticky works */
                }
                #sidebar.collapsed {
                    min-width: 80px;
                    max-width: 80px;
                    text-align: center;
                }
                #sidebar .sidebar-header {
                    border-bottom: 1px solid #474747;
                }
                #sidebar ul.components {
                    border-bottom: 1px solid #474747;
                }
                #sidebar ul li a {
                    transition: all 0.2s;
                }
                #sidebar ul li a:hover {
                    background: #555;
                }
                #sidebar ul li.active > a,
                a[aria-expanded="true"] {
                    background: #3a3a3a;
                }
            `}</style>
        </nav>
    );
};

// New: Admin dashboard home component
const Dashboard = () => {
    return (
        <div className="p-4 p-md-5">
            <h2 className="fw-bold mb-4">Dashboard</h2>
            <div className="row g-4">
                <div className="col-md-4">
                    <div className="card text-center shadow-sm h-100">
                        <div className="card-body">
                            <h5 className="card-title">Total Articles</h5>
                            <p className="card-text fs-1 fw-bold">125</p>
                            <a href="#" className="btn btn-outline-primary">View Articles</a>
                        </div>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card text-center shadow-sm h-100">
                        <div className="card-body">
                            <h5 className="card-title">Total Comments</h5>
                            <p className="card-text fs-1 fw-bold">832</p>
                            <a href="#" className="btn btn-outline-secondary">Manage Comments</a>
                        </div>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card text-center shadow-sm h-100">
                        <div className="card-body">
                            <h5 className="card-title">Monthly Views</h5>
                            <p className="card-text fs-1 fw-bold">12.8k</p>
                            <a href="#" className="btn btn-outline-info">View Statistics</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Article publishing interface component
// Main app component
export default function App() {
    const [isSidebarCollapsed, setSidebarCollapsed] = useState(false);
    const {isLoggedIn, username, isLoading} = useAuth()
    if(isLoading){
        return <div>Loading</div>
    }
    if (!isLoggedIn) {
     return <Navigate to="/login" replace />;
    }
    const toggleSidebar = () => {
        setSidebarCollapsed(!isSidebarCollapsed);
    };
    return (
        <div className="d-flex bg-light">
            {/* Left sidebar */}
            <Sidebar isCollapsed={isSidebarCollapsed} />
            {/* Right content area */}
            <div className="flex-grow-1">
                {/* Top navigation bar */}
                <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
                    <div className="container-fluid">
                        <button type="button" onClick={toggleSidebar} className="btn btn-outline-secondary">
                            <i className="bi bi-list"></i>
                        </button>

                        <div className="d-flex align-items-center ms-auto">
                            <span className="navbar-text me-3">Welcome, {username}</span>
                            <img src="https://placehold.co/40x40/EFEFEF/AAAAAA?text=A" className="rounded-circle" alt="user avatar" />
                        </div>
                    </div>
                </nav>
                {/* Main content */}
                <main>
                <Routes>
                    <Route index element={<Dashboard />} />
                    <Route path="/newArticle" element={<NewArticle />}></Route>
                    <Route path="/myArticle" element={<MyArticle />}></Route>
                    <Route path="/settings" element={<Settings />}></Route>
                    <Route path="/edit/:id" element={<EditArticle />} /> {/* 2. Add route for edit page */}
                </Routes>
                </main>
            </div>
             {/* Import Bootstrap JS (optional, for some component features) */}
            <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>
        </div>
    );
}
