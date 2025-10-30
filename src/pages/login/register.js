import React, { useState } from 'react';
import Header from '../header'; // 假设你的 Header 组件在这里
import axios from 'axios';

// RegisterPage 组件
const Register = () => {
  axios.defaults.withCredentials = true; 
  // 注册页面需要用户名、密码和确认密码
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState(""); // 新增确认密码 state
  
  // 记住我/同意条款等，注册页面可以改为同意条款
  const [checked, setChecked] = useState(false); 

  const ajax = (e) => {
    e.preventDefault();
    
    // 简单的客户端验证
    if (password !== confirmPassword) {
      console.log("两次输入的密码不一致！");
      alert("两次输入的密码不一致！");
      return;
    }

    if (!checked) {
      console.log("请阅读并同意服务条款！");
      alert("请阅读并同意服务条款！");
      return;
    }

    console.log("准备注册...");
    
    // 假设注册接口为 /register
    const params = new URLSearchParams();
    params.append('username', name);
    params.append('password', password);
    axios({
      method: "post",
      data: params,
      url: "http://localhost:3001/register", // 注册接口URL
    }).then((res) => {

        console.log("注册成功响应：", res.data);
        // 注册成功后的逻辑，例如跳转到登录页
        alert("注册成功！请前往登录。");
        window.location.href = '/login'; // 示例跳转

    }).catch((e) => {
      console.log("注册失败：", e.message);
      alert("注册失败：" + e.response.msg);
    });
  };

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      {/* 1. 顶部 Header */}
      <Header />

      {/* 2. 页面主体：居中的注册卡片 */}
      <div className="container my-5 flex-grow-1 d-flex align-items-center justify-content-center">
        <div className="row w-100 justify-content-center">
          <div className="col-md-8 col-lg-6 col-xl-5">
            
            {/* 注册卡片 */}
            <div className="card shadow-lg border-0 rounded-3">
              <div className="card-body p-4 p-md-5">
                
                {/* 标题 */}
                <h2 className="card-title text-center mb-4 fw-bold text-primary">
                  用户注册
                </h2>
                <p className="text-center text-muted mb-5">
                  创建一个新账户
                </p>

                {/* 注册表单 */}
                <form>
                  {/* 用户名输入框 */}
                  <div className="mb-3">
                    <label 
                      htmlFor="usernameInput" 
                      className="form-label fw-semibold"
                    >
                      账户名
                    </label>
                    <input
                      type="text"
                      className="form-control form-control-lg"
                      id="usernameInput"
                      placeholder="输入账户名"
                      value={name} 
                      onChange={(e) => {setName(e.target.value)}}
                      required
                    />
                  </div>

                  {/* 密码输入框 */}
                  <div className="mb-3">
                    <label 
                      htmlFor="passwordInput" 
                      className="form-label fw-semibold"
                    >
                      密码
                    </label>
                    <input
                      type="password"
                      className="form-control form-control-lg"
                      id="passwordInput"
                      placeholder="设置密码"
                      value={password} 
                      onChange={(e) => {setPassword(e.target.value)}}
                      required
                    />
                  </div>

                  {/* 确认密码输入框 */}
                  <div className="mb-4">
                    <label 
                      htmlFor="confirmPasswordInput" 
                      className="form-label fw-semibold"
                    >
                      确认密码
                    </label>
                    <input
                      type="password"
                      className="form-control form-control-lg"
                      id="confirmPasswordInput"
                      placeholder="再次输入密码"
                      value={confirmPassword} 
                      onChange={(e) => {setConfirmPassword(e.target.value)}}
                      required
                    />
                  </div>

                  {/* 同意条款（Checkbox） */}
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    {/* 同意条款 */}
                    <div className="form-check">
                      <input 
                        className="form-check-input" 
                        type="checkbox" 
                        value="" 
                        id="agreeTermsCheck"
                        checked={checked} 
                        onChange={(e) => {setChecked(e.target.checked)}}
                        required // 注册通常要求同意条款
                      />
                      <label 
                        className="form-check-label" 
                        htmlFor="agreeTermsCheck"
                      >
                        我同意
                        <a href="#" className="text-decoration-none ms-1">
                          服务条款
                        </a>
                      </label>
                    </div>
                  </div>

                  {/* 注册按钮 */}
                  <div className="d-grid gap-2 pt-2">
                    <button 
                      type="submit" 
                      className="btn btn-primary btn-lg fw-bold"
                      onClick={ajax}
                    >
                      注册
                    </button>
                  </div>
                </form>
                
                {/* 登录链接 */}
                <div className="text-center mt-4">
                  <p className="text-muted">
                    已经有账户了? 
                    <a href="login" className="text-decoration-none ms-1">
                      立即登录
                    </a>
                  </p>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>

      {/* 3. 底部（可选） */}
      <footer className="footer mt-auto py-3 bg-white border-top">
        <div className="container text-center">
          <span className="text-muted">© 2025 您的公司名称</span>
        </div>
      </footer>
    </div>
  );
};

export default Register;