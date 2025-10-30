import React, { useEffect, useState } from 'react';
import Header from '../header';
import axios from 'axios';
// --- Mock Data ---
// This data simulates what you might get from an API.


// --- Components ---

/**
 * Displays the blog's avatar, title, and subtitle.
 */
const BlogInfo = ({settings}) => {
    console.log(settings)
    return(
    <header className="text-center my-5">
        <img
            src={settings.photo}
            alt="Author Avatar"
            className="rounded-circle img-thumbnail mb-3"
            style={{ width: '150px', height: '150px' }}
        />
        <h1 className="display-4 fw-bold">{settings.title}</h1>
        <p className="lead text-muted">{settings.description}</p>
    </header>
);
}

/**
 * A card component for a single blog article.
 */
const ArticleCard = ({ article }) => {
    // Truncate content to the first 50 characters, ensuring whole words.
    const getSnippet = (text) => {
        if(!text)   return ""
        if (text.length <= 100) return text;
        const sub = text.substring(0, 100);
        return sub.substring(0, sub.lastIndexOf(" ")) + " ...";
    };

    return (
        <div className="col-lg-4 col-md-6 mb-4">
            <div className="card h-100 shadow-sm border-0 rounded-lg overflow-hidden">
                <img src={article.imageUrl} className="card-img-top" alt={article.title} />
                <div className="card-body d-flex flex-column">
                    <h5 className="card-title fw-bold">{article.title}</h5>
                    <p className="card-text text-muted flex-grow-1">{getSnippet(article.content)}</p>
                    <a href={"/article/"+article.id} className="btn btn-primary mt-auto align-self-start">Read More</a>
                </div>
                <div className="card-footer bg-white text-muted d-flex justify-content-between align-items-center small">
                    <span>{new Date(article.timestamp*1000).toLocaleString()}</span>
                    <span>
                        <i className="fas fa-eye me-1"></i> {article.views} Views
                    </span>
                </div>
            </div>
        </div>
    );
};



/**
 * The main container that lists all blog articles.
 */
const ArticleList = ({ articles }) => (
    
    <div className="container py-5">
        <h2 className="mb-4 fw-bold text-center">Latest Posts</h2>
        <div className="row">
            {articles.map(article => (
                <ArticleCard key={article.id} article={article} />
            ))}
        </div>
    </div>
);


/**
 * The main App component that ties everything together.
 */
export default function Index() {
    const [articles,setArticles] = useState([])
    const [settings,setSettings] = useState([])
    useEffect(()=>{
        axios({
            method:"get",
            url:"http://localhost:3001/article/all"
        }).then(articles_ajax=>{
            setArticles(articles_ajax.data.data)
        })
        axios({
            method:"get",
            url:"http://localhost:3001/settings/get"
        }).then(res=>{
            setSettings(res.data.data)
        })
    },[])
    return (
        <div>
            {/* To make this work, ensure you have Bootstrap and Font Awesome linked.
              In a real project, this would be in your main index.html file.
              
              Example for index.html <head>:
              <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
              <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
              <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js" defer></script>
            */}
            <Header />

<div class="modal fade" id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
  <div class="modal-dialog">
    <div class="modal-content">
      <div class="modal-header">
        <h1 class="modal-title fs-5" id="exampleModalLabel">Modal title</h1>
        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>
      <div class="modal-body">
        ...
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
        <button type="button" class="btn btn-primary">Save changes</button>
      </div>
    </div>
  </div>
</div>
            <main>
                <BlogInfo settings={settings} />
                <ArticleList articles={articles} />
            </main>
            <footer className="text-center py-4 bg-light mt-5 border-top">
                <p className="mb-0 text-muted">&copy; 2025 My Creative Corner. All Rights Reserved.</p>
            </footer>
        </div>
    );
}
