import axios from 'axios';
import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
const ArticlePublisher = () => {
    const [title,setTitle] = useState("")
    const [content,setContent] = useState("")
    const [file,setFile] = useState(null)
    const {isLoggedIn,username,isLoading,token} = useAuth()
    const publish = async()=>{
        const formData = new FormData();
 
        formData.append("title", title);
        formData.append("content", content);
        
        if (file) {
            formData.append("file", file);
        }
        const response = await axios.post("http://localhost:3001/article/add",formData,{
            headers:{
                "Authorization":token
            },
            withCredentials:true
        })
        console.log(response)
    }
    const handleFileChange = (e)=>{
        setFile(e.target.files[0])
    }
    return (
        <div className="p-4 p-md-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="fw-bold">Publish a new Article</h2>
                <div className="d-flex gap-2">
                    <button className="btn btn-secondary">
                        <i className="bi bi-archive me-2"></i>Save as draft
                    </button>
                    <button className="btn btn-primary" onClick={publish}>
                         <i className="bi bi-send me-2" ></i>Publish now
                    </button>
                </div>
            </div>

            <div className="card shadow-sm border-0">
                <div className="card-body p-4">
                    <form>
                        <div className="mb-4">
                            <label htmlFor="articleTitle" className="form-label fs-5" >Title</label>
                            <input type="text" value={title} onChange={(e)=>{console.log(title);setTitle(e.target.value)}} className="form-control form-control-lg" id="articleTitle" placeholder="请输入您的文章标题..." />
                        </div>

                        <div className="mb-4">
                            <label htmlFor="articleContent"  className="form-label fs-5" >Content</label>
                            <textarea  value={content} onChange={(e)=>{setContent(e.target.value)}} className="form-control" id="articleContent" rows="15" placeholder="在这里开始您的创作之旅... (支持 Markdown)"></textarea>
                        </div>
                        

                        <div className="mt-4">
                            <label htmlFor="articleCover" className="form-label fs-5">Cover</label>
                            <input className="form-control" type="file" id="articleCover" onChange={handleFileChange}/>
                            <div className="form-text">Please upload a photo with a proportion of 16:9</div>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
};

export default ArticlePublisher;

