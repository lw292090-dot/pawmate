
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../App';

const Profile: React.FC = () => {
  const navigate = useNavigate();
  const { user, setLoggedIn, setUser } = useApp();

  // If no user, maybe redirect to login or show guest components
  // But usually we are protected by route logic or empty state

  const handleLogout = () => {
    setLoggedIn(false);
    setUser(null);
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const menuItems = [
    { label: '收藏的宠物', icon: 'favorite', color: 'bg-red-50 text-red-500', path: '/favorites' },
    { label: '领养历史', icon: 'history', color: 'bg-blue-50 text-blue-500', path: '#' },
    { label: '我的发布/管理', icon: 'pets', color: 'bg-purple-50 text-purple-500', path: '/my-posts' },
    { label: '审核领养申请', icon: 'fact_check', color: 'bg-green-50 text-green-500', path: '/adoption-review/1' },
    { label: '设置', icon: 'settings', color: 'bg-neutral-100 text-neutral-600', path: '#' },
    { label: '帮助与支持', icon: 'help', color: 'bg-primary/10 text-primary', path: '#' },
  ];

  const displayName = user?.name || '未登录用户';
  const displayLocation = '上海, 中国'; // Placeholder until we add location to profile
  const displayAvatar = user?.avatar_url || "https://lh3.googleusercontent.com/aida-public/AB6AXuDxJStmMSJ0okGQstXPTW-6wWe7oSpMhXrE_tymck39siJk9oDXBWhAH9-D8lO3XV4sgW_0DFeaz6MD5m4FrYxH_tJtQVRsCuIyI44OtcbVjBcu7Jhu_KB5xZ-hX6DCCYlevKRzdWJf1pAeu5iW7X9GH9hHMCVbgLoy_vwzAHmAmLglHEzJRqwii5QiJ8N_XO1pD49U0_Fg_lp5XM7CsakEbFk_xL8rX9Piodcak0py64MYxPeh_p-E_e5d078DKAaPePteLwrPtNI";

  return (
    <div className="flex flex-col pb-24 min-h-screen bg-background-light dark:bg-background-dark">
      <header className="px-4 py-4 sticky top-0 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md z-10">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">个人中心</h2>
          <button className="p-2"><span className="material-symbols-outlined">edit</span></button>
        </div>
      </header>

      <div className="flex flex-col items-center px-4 pt-2 pb-6">
        <div className="relative">
          <img src={displayAvatar} className="size-32 rounded-full border-4 border-white shadow-lg object-cover" alt={displayName} />
          <div className="absolute bottom-1 right-1 bg-primary text-white rounded-full p-1.5 shadow-md">
            <span className="material-symbols-outlined text-[16px]">camera_alt</span>
          </div>
        </div>
        <div className="mt-4 flex flex-col items-center">
          <h1 className="text-2xl font-bold">{displayName}</h1>
          <div className="flex items-center gap-1 mt-1 text-text-secondary">
            <span className="material-symbols-outlined text-[18px]">location_on</span>
            <p className="text-sm font-medium">{displayLocation}</p>
          </div>
        </div>
      </div>

      <div className="px-4 py-2">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-bold">我的申请</h3>
          <a className="text-sm font-semibold text-primary" href="#">查看全部</a>
        </div>
        <div className="flex flex-col gap-3">
          {[
            { name: 'Goldie', breed: '金毛', status: '审核中', color: 'bg-orange-100 text-orange-800', date: '10月24日', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB61-NeVNjSfu5n2c_hlYA71a1x7fFbnmjl50G_SrRAs7mO9zOguAGP4ePtvgBMIMELURL5_V0JICBz7vAVOfLvPK2sW8wsdHSzo4DtyBmR7YEN9Qh1Ba5XmPNZbzIkFkvdW4Sxs22K-FTTW2v8I77R_q2Djz4rM3K3_iarQkcYSaBvx-LDc4wsQUASYJAQRE0GfPoHPNfZn1QGCIQWQQVH-JTvNdmSTlB1kJN1X-K9zy5RG3EyU1du-VVCunqWNt3enqLhLdx_Xr0' },
            { name: 'Mittens', breed: '三花猫', status: '已通过', color: 'bg-green-100 text-green-800', date: '9月12日', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAhaZH1oC84sEsktUud0TdWVsrGzsasMTkueuLbcelu02Je_QpEi5AsVdsmZnFlGNXqICdC-Jt1ajiFlj2DhIWKLwnoeoeP7WJTz1aAhfvzOylJKc2qhe5-7_4r_MAMiZsSE_JdeNSKfviXdVBs9LC5w7_2ZSPlE_6FoBTm054bpJ-HSRZH-3RDz0077uMQfxm8lwcTA_MVswO-tpY44LQsdBaSPDHOicZ7DGPxkP48dVbZ0YqYSRKL5aR-Viwt63iCJ_UXX9ldH_c' }
          ].map(item => (
            <div key={item.name} className="bg-white dark:bg-surface-dark rounded-lg p-3 shadow-sm flex items-center gap-4">
              <img src={item.img} className="size-16 rounded-lg object-cover" alt={item.name} />
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start">
                  <h4 className="font-bold truncate">{item.name}</h4>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${item.color}`}>{item.status}</span>
                </div>
                <p className="text-sm text-text-secondary">{item.breed}</p>
                <p className="text-xs text-text-secondary mt-1">提交于 {item.date}</p>
              </div>
              <span className="material-symbols-outlined text-neutral-300">chevron_right</span>
            </div>
          ))}
        </div>
      </div>

      <div className="px-4 py-4 mt-2">
        <h3 className="text-lg font-bold mb-3">账号设置</h3>
        <div className="bg-white dark:bg-surface-dark rounded-xl shadow-sm overflow-hidden">
          {menuItems.map((item, idx) => (
            <button
              key={idx}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center gap-4 p-4 ${idx < menuItems.length - 1 ? 'border-b border-black/5' : ''} active:bg-black/5 text-left`}
            >
              <div className={`flex items-center justify-center size-10 rounded-full ${item.color} shrink-0`}>
                <span className="material-symbols-outlined">{item.icon}</span>
              </div>
              <div className="flex-1 text-base font-medium">{item.label}</div>
              <span className="material-symbols-outlined text-neutral-300">chevron_right</span>
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 mt-2 mb-6">
        <button onClick={handleLogout} className="w-full py-3.5 text-red-500 font-semibold active:bg-red-50 rounded-lg">退出登录</button>
      </div>
    </div>
  );
};

export default Profile;
