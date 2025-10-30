import React, { use, useEffect, useRef, useState } from 'react';
import Header from '../header';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import ReactMarkdown from 'react-markdown';
function CommentUnit({comment,latestToken}){
  const [vote,setVote] = useState(comment.voteType);
  const [likes,setLikes] = useState(comment.likes);
  const [dislikes,setDislikes] = useState(comment.dislikes);
  
  const submitVote = (voteType) => {
    if(!latestToken.current){
      alert("You are not logged in");
      return;
    }
    axios.post('http://localhost:3001/comment/vote',
    {
      commentId: comment.id,
      voteType: voteType
    },
    {
      headers: {
        "Authorization": latestToken.current
      }
    }
    ).then(votes=>{
      setVote(voteType);
      if(voteType===1){
        setLikes(likes+1);
        if(vote===-1){
          setDislikes(dislikes-1);
        }
      }else{
        setDislikes(dislikes+1);
        if(vote===1){
          setLikes(likes-1);
        }
      }
    });
  }
  return (
<div className="d-flex mb-3" key={comment.id}>
                <div className="flex-shrink-0">
                  <img src="https://placehold.co/50x50/EBF8FF/3182CE?text=A&font=source-sans-pro" alt="Commenter avatar" className="rounded-circle" />
                </div>
                <div className="ms-3 flex-grow-1">
                  <div className="d-flex justify-content-between align-items-center">
                    <h6 className="fw-bold mb-0">{comment.author}</h6>
                    <small className="text-muted">{new Date(comment.date*1000).toLocaleString()}</small>
                  </div>
                  <p className="mt-1 mb-0">{comment.text}</p>
                  {/* Like and dislike buttons */}
                  <div className="mt-2 d-flex align-items-center">
                    <button className={`btn btn-sm btn-light me-2 comment-action-btn ${vote===1 && "active"}`} onClick={()=>{submitVote(1)}}>
                      <i className={`bi ${vote=== 1 ? "bi-hand-thumbs-up-fill" : "bi-hand-thumbs-up"}`}></i>
                      <span className="ms-1">{likes}</span>
                    </button>
                    <button className={`btn btn-sm btn-light comment-action-btn ${vote===-1 && "active"}`} onClick={()=>{submitVote(-1)}}>
                      <i className={`bi ${vote=== -1 ? "bi-hand-thumbs-down-fill" : "bi-hand-thumbs-down"}`}></i>
                      <span className="ms-1">{dislikes}</span>
                    </button>
                  </div>
                </div>
              </div>
  )
}

const CommentSection = ({ comments, setComments, latestToken,username }) => {
  const id = useParams().id;
  const [mycomment, setmycomment] = useState('');

  const onCommentSubmit = (e) => {
    e.preventDefault();
    if (!latestToken.current) {
      alert("You are not logged in");
      return;
    }
    setmycomment('');
    axios({
      method: "post",
      url: "http://localhost:3001/comment/set",
      data: {
        articleId: id,
        text: mycomment
      },
      headers: {
        "Authorization": latestToken.current
      }
    }).then(comments_ajax => {
      setComments([...comments, {
        id: comments_ajax.data.data,
        author: username,
        avatar: 'https://placehold.co/50x50/FFF5F5/E53E3E?text=C&font=source-sans-pro',
        date: new Date().getTime()/1000,
        likes: 0,
        dislikes: 0,
        vote_type: 0,
        text: mycomment,
      }]);
    });
  };

  return (
    <div className="card mt-4">
      <div className="card-body">
        <h3 className="card-title mb-4">Comments</h3>

        {/* Comment list (static placeholder) */}
        <div className="mb-4">
          {comments.map(comment => {
            return <CommentUnit comment={comment} latestToken={latestToken}></CommentUnit>;
          })}
        </div>
        {/* Comment box */}
        <hr />
        <h5 className="mb-3">Share your thoughts</h5>
        <form onSubmit={onCommentSubmit}>
          <div className="mb-3">
            <textarea
              className="form-control"
              rows="3"
              placeholder="Enter your comment here..."
              value={mycomment}
              onChange={(e) => { setmycomment(e.target.value); }}
              required
            ></textarea>
          </div>
          <button type="submit" className="btn btn-primary">Submit Comment</button>
        </form>
      </div>
    </div>
  );
};

/**
 * Main app component
 */
export default function App() {
  // State is preserved here for your practice
  const [post, setPost] = useState([]);
  const [comments, setComments] = useState([]);
  const id = useParams().id;
  const { isLoggedIn, username, isLoading, token } = useAuth();
  // Inject Bootstrap CSS and some basic styles
  React.useEffect(() => {
    axios({
      method: "get",
      url: "http://localhost:3001/article/get?id=" + id
    }).then(post_ajax => {
      setPost(post_ajax.data.data);
    });
    const style = document.createElement('style');
    style.innerHTML = `
      @import url('https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css');
      body {
          background-color: #f8f9fa; /* Give the page a light gray background */
      }
      .comment-action-btn {
          color: #6c757d;
          transition: all 0.2s ease-in-out;
      }
      .comment-action-btn:hover, .comment-action-btn:focus {
          color: #0d6efd;
          background-color: #e7f1ff;
          transform: translateY(-2px);
      }
      .comment-action-btn.active {
        color: #0d6efd;
        background-color: #e7f1ff;
      }
    `;
    document.head.appendChild(style);
  }, []);
  const latestToken = useRef(token);
  useEffect(() => {
    latestToken.current = token;
  }, [token]);
  React.useEffect(() => {
    if(!isLoading){
      axios({
        method: "get",
        url: "http://localhost:3001/comment/get?id=" + id,
        headers:{
          "Authorization": token
        }
      }).then(comments_ajax => {
        setComments(comments_ajax.data.data ?? []);
      });
    }
  }, [isLoading]);
  return (
    <>
      <Header />
      <div className="container my-5">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            {/* Article content area */}
            <div className="card shadow-sm">
              <div className="card-body p-4 p-md-5">
                {/* Title (static placeholder) */}
                <h1 className="text-center mb-3">{post.title}</h1>
                {/* Views and time (static placeholder) */}
                <div className="text-center text-muted mb-4">
                  <span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-person-fill me-1" viewBox="0 0 16 16">
                      <path d="M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6" />
                    </svg>
                    Author: {post.username}
                  </span>
                  <span className="mx-3">|</span>
                  <span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-eye me-1" viewBox="0 0 16 16">
                      <path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8M1.173 8a13 13 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5s3.879 1.168 5.168 2.457A13 13 0 0 1 14.828 8q-.086.13-.195.288c-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5s-3.879-1.168-5.168-2.457A13 13 0 0 1 1.172 8z" />
                      <path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5M4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0" />
                    </svg>
                    Views: {post.views}
                  </span>
                  <span className="mx-3">|</span>
                  <span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-calendar3 me-1" viewBox="0 0 16 16">
                      <path d="M14 0H2a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2M1 3.857C1 3.384 1.448 3 2 3h12c.552 0 1 .384 1 .857v10.286c0 .473-.448.857-1 .857H2c-.552 0-1-.384-1-.857V3.857z" />
                      <path d="M6.5 7a1 1 0 1 0 0-2 1 1 0 0 0 0 2m3 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2m3 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2m-9 3a1 1 0 1 0 0-2 1 1 0 0 0 0 2m3 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2m3 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2m3 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2m-9 3a1 1 0 1 0 0-2 1 1 0 0 0 0 2m3 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2m3 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2" />
                    </svg>
                    Published on: {new Date(post.timestamp * 1000).toLocaleString()}
                  </span>
                </div>

                <hr />
                {/* Main content (static placeholder) */}
                <div className="mt-4 fs-5">
                  <ReactMarkdown>
                    {post.content}
                  </ReactMarkdown>
                </div>
              </div>
            </div>
            {/* Comment section */}
            <CommentSection comments={comments} setComments={setComments} latestToken={latestToken} username={username}/>
          </div>
        </div>
      </div>
    </>
  );
}
