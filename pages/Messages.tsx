
import React from 'react';
import { MOCK_CHATS } from '../constants';

const Messages: React.FC = () => {
  return (
    <div className="flex h-full flex-col bg-background-light dark:bg-background-dark">
      <header className="sticky top-0 z-10 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md px-5 pt-14 pb-2">
        <div className="flex items-center justify-between">
          <div className="w-12"></div>
          <h2 className="text-lg font-bold">消息</h2>
          <button className="text-primary text-base font-bold w-12 text-right">编辑</button>
        </div>
        <div className="py-2">
          <h1 className="text-3xl font-extrabold tracking-tight">聊天</h1>
        </div>
        <div className="py-3">
          <div className="flex w-full items-center rounded-xl h-12 bg-[#EAE8E4] dark:bg-surface-dark px-4">
            <span className="material-symbols-outlined text-[20px] text-text-secondary">search</span>
            <input className="flex-1 bg-transparent border-none focus:ring-0 text-base px-3" placeholder="搜索救助站或救助者" />
          </div>
        </div>
      </header>

      <main className="flex-1 px-0 pb-24">
        {MOCK_CHATS.map((chat) => (
          <div key={chat.id} className="group cursor-pointer active:bg-black/5 dark:active:bg-white/5 transition-colors">
            <div className="flex items-center gap-4 px-5 py-3">
              <img src={chat.avatar} alt={chat.senderName} className="size-[60px] rounded-full border-2 border-white dark:border-background-dark object-cover" />
              <div className="flex flex-col justify-center flex-1 min-w-0">
                <div className="flex justify-between items-baseline mb-1">
                  <p className="text-base font-bold truncate pr-2">{chat.senderName}</p>
                  <p className="text-text-secondary text-xs font-medium">{chat.time}</p>
                </div>
                <div className="flex justify-between items-center">
                  <p className={`text-[15px] leading-snug line-clamp-2 pr-4 ${chat.unreadCount ? 'font-bold text-text-main dark:text-white' : 'text-text-secondary'}`}>
                    {chat.lastMessage}
                  </p>
                  {chat.unreadCount ? (
                    <div className="shrink-0 size-3 rounded-full bg-primary shadow-sm ring-4 ring-background-light dark:ring-background-dark"></div>
                  ) : (
                    <span className="material-symbols-outlined text-primary text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>done_all</span>
                  )}
                </div>
              </div>
            </div>
            <div className="ml-[92px] h-px bg-black/5 dark:bg-white/5"></div>
          </div>
        ))}
        <div className="py-8 flex justify-center items-center opacity-40">
          {[1, 2, 3].map(i => <div key={i} className="h-1 w-1 bg-gray-400 rounded-full mx-1"></div>)}
        </div>
      </main>

      <button className="fixed bottom-24 right-5 h-14 w-14 rounded-full bg-primary shadow-lg flex items-center justify-center text-white z-20 transition-transform active:scale-95">
        <span className="material-symbols-outlined text-[28px]">edit_square</span>
      </button>
    </div>
  );
};

export default Messages;
