import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../App';
import * as authService from '../services/auth';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const { setLoggedIn, setUser } = useApp();

  // ... state declarations ...
  const [isRegistering, setIsRegistering] = useState(false);
  const [loading, setLoading] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    if (!email || !password) return setError('请填写完整信息');
    if (isRegistering && !name) return setError('请输入昵称');

    setError('');
    setLoading(true);

    try {
      if (isRegistering) {
        const regRes = await authService.register(email, password, name);
        if (!regRes.session) {
          alert('注册成功！请前往邮箱查收确认邮件后再登录。');
          setIsRegistering(false);
          setLoading(false);
          return;
        }

        alert('注册成功！正在登录...');
        const res = await authService.login(email, password);
        handleAuthSuccess(res);
      } else {
        const res = await authService.login(email, password);
        handleAuthSuccess(res);
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || '操作失败，请检查账号密码');
    } finally {
      setLoading(false);
    }
  };

  const handleAuthSuccess = (data: any) => {
    console.log('Auth Success:', data);
    setLoggedIn(true);
    let currentUser;
    if (data.profile) {
      currentUser = data.profile;
    } else if (data.user) {
      currentUser = {
        id: data.user.id,
        email: data.user.email,
        name: data.user.email.split('@')[0],
        role: 'user'
      };
    }

    setUser(currentUser);
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('user', JSON.stringify(currentUser));
    navigate('/');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background-light dark:bg-background-dark p-6">
      <div className="w-full h-[30vh] relative flex items-end justify-center mb-6">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/10 rounded-full blur-3xl"></div>
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBP1uiSyjv-CPoODRVMm0jIREkQZ-x4bpD53dQAjUt-vkyFvHMAebJSG1SCus3i9kIcptYpRQSDndG_lhwPCqLDrhhhqNcvBW59HXU6jpP1E3XDQNrY9VGDy-CFM8AAP1kQ1RaYUXE5zFwzqkjHiNRY_yaNX-Poya4bULU5Vr2JgbexeSlSXZnVJU1bgLQfU_ptdrPzu2OWWJ0SekRA05Q5Zcei2uy2g09MyPMLWceMTlZvCgIzMpdqO8CiAgPNYMOtT1dAJJSq9wo"
          alt="Login Pet"
          className="h-full object-contain relative z-10"
        />
      </div>

      <div className="w-full max-w-sm">
        <h1 className="text-3xl font-bold mb-2">{isRegistering ? '创建账号' : '欢迎回来'}</h1>
        <p className="text-text-secondary mb-8">{isRegistering ? '加入我们，给它们一个家' : '给毛孩子一个家'}</p>

        {error && <div className="mb-4 p-3 bg-red-50 text-red-500 rounded-xl text-sm">{error}</div>}

        <div className="space-y-4">

          {isRegistering && (
            <div className="relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary">person</span>
              <input
                className="w-full h-14 pl-12 pr-4 bg-white dark:bg-surface-dark border-none rounded-full shadow-sm focus:ring-2 focus:ring-primary/50"
                placeholder="昵称"
                value={name}
                onChange={e => setName(e.target.value)}
              />
            </div>
          )}

          <div className="relative">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary">mail</span>
            <input
              className="w-full h-14 pl-12 pr-4 bg-white dark:bg-surface-dark border-none rounded-full shadow-sm focus:ring-2 focus:ring-primary/50"
              placeholder="邮箱"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>
          <div className="relative">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary">lock</span>
            <input
              className="w-full h-14 pl-12 pr-12 bg-white dark:bg-surface-dark border-none rounded-full shadow-sm focus:ring-2 focus:ring-primary/50"
              placeholder="密码"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full h-14 bg-primary text-white font-bold text-lg rounded-full shadow-lg transition-transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? '处理中...' : (isRegistering ? '立即注册' : '登录')}
          </button>

          <div className="text-center pt-2">
            <button
              onClick={() => {
                setIsRegistering(!isRegistering);
                setError('');
              }}
              className="text-sm text-text-secondary hover:text-primary underline"
            >
              {isRegistering ? '已有账号？去登录' : '没有账号？去注册'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
