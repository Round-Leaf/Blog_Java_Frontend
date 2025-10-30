import React, { useState } from 'react';
import Header from '../header'; 
import axios from 'axios';

const Login = () => {
  axios.defaults.withCredentials = true; 
  const [name,setName] = useState("")
  const [password,setPassword] = useState("")
  const [checked,setChecked] = useState(false)
  
  const ajax = (e)=>{
    e.preventDefault();
    console.log(123)
    axios({
        method:"post",
        data:new URLSearchParams({
            username:name,
            password:password
        }),
        url:"http://localhost:3001/user/login",
    }).then((res)=>{
        if(res.data.code===1){
          alert("Login success")
          console.log(res)
          localStorage.setItem('user', JSON.stringify({
            token: res.data.data,
            tokenTime: new Date().getTime()/1000,
            userName: name
          })
          );
         // console.log(localStorage.getItem('user'));
          window.location.href = '/manage/newArticle'
        }else{
          alert("Login failed")
        }
    }).catch((e)=>{
        console.log(e.message)
        if(e.response.status==401){
          alert(e.response.data.message);
        }
    })
  }
  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <Header />

      <div className="container my-5 flex-grow-1 d-flex align-items-center justify-content-center">
        <div className="row w-100 justify-content-center">
          <div className="col-md-8 col-lg-6 col-xl-5">
            
            <div className="card shadow-lg border-0 rounded-3">
              <div className="card-body p-4 p-md-5">
                
                <h2 className="card-title text-center mb-4 fw-bold text-primary">
                  Login
                </h2>
                <p className="text-center text-muted mb-5">
                  Login with your username and password
                </p>

                <form>
                  <div className="mb-3">
                    <label 
                      htmlFor="usernameInput" 
                      className="form-label fw-semibold"
                    >
                      Username
                    </label>
                    <input
                      type="text"
                      className="form-control form-control-lg"
                      id="usernameInput"
                      placeholder="Please enter your username"
                      value={name} 
                      onChange={(e) => {setName(e.target.value)}}
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label 
                      htmlFor="passwordInput" 
                      className="form-label fw-semibold"
                    >
                      Password
                    </label>
                    <input
                      type="password"
                      className="form-control form-control-lg"
                      id="passwordInput"
                      placeholder="Please enter your password"
                      value={password} 
                      onChange={(e) => {setPassword(e.target.value)}}
                      required
                    />
                  </div>

                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <div className="form-check">
                      <input 
                        className="form-check-input" 
                        type="checkbox" 
                        value="" 
                        checked={checked} 
                        onChange={(e) => {setChecked(!checked)}}
                      />
                      <label 
                        className="form-check-label" 
                        htmlFor="rememberMeCheck"
                      >
                        Remember me
                      </label>
                    </div>
                    
                    <a href="#" className="text-decoration-none text-muted">
                      Forget your password?
                    </a>
                  </div>

                  <div className="d-grid gap-2 pt-2">
                    <button 
                      type="submit" 
                      className="btn btn-primary btn-lg fw-bold"
                      onClick={ajax}
                    >
                      Login
                    </button>
                  </div>
                </form>
                
                <div className="text-center mt-4">
                  <p className="text-muted">
                    Not have a account yet?
                    <a href="register" className="text-decoration-none ms-1">
                      Register now
                    </a>
                  </p>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
      <footer className="footer mt-auto py-3 bg-white border-top">
        <div className="container text-center">
          <span className="text-muted">© Linfeng's blog</span>
        </div>
      </footer>
    </div>
  );
};

export default Login;