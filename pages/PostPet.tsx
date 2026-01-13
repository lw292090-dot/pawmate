
import React from 'react';
import { useNavigate } from 'react-router-dom';

const PostPet: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-background-light dark:bg-background-dark pb-32">
      <header className="sticky top-0 z-50 flex items-center justify-between bg-white dark:bg-surface-dark p-4 backdrop-blur-sm">
        <button onClick={() => navigate(-1)} className="size-10 flex items-center justify-center rounded-full"><span className="material-symbols-outlined">close</span></button>
        <h2 className="text-lg font-bold">发布新宠物</h2>
        <button className="text-primary font-bold px-3 py-1">重置</button>
      </header>

      <main className="flex-1 p-4 flex flex-col gap-6">
        <div
          onClick={() => document.getElementById('file-upload')?.click()}
          className="flex flex-col items-center justify-center gap-4 rounded-3xl border-2 border-dashed border-primary/30 bg-white dark:bg-surface-dark py-10 cursor-pointer hover:bg-black/5 transition-colors"
        >
          <input type="file" id="file-upload" className="hidden" multiple accept="image/*,video/*" />
          <div className="size-16 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="material-symbols-outlined text-primary text-3xl">add_a_photo</span>
          </div>
          <div className="flex flex-col items-center gap-1 text-center">
            <p className="text-lg font-bold">上传照片/视频</p>
            <p className="text-text-secondary text-sm">展现它最可爱的一面 (最多9张)</p>
          </div>
        </div>

        <section className="flex flex-col gap-4">
          <h3 className="text-lg font-bold">基本信息</h3>
          <div className="bg-white dark:bg-surface-dark rounded-3xl p-5 flex flex-col gap-5 shadow-sm">
            <label className="flex flex-col gap-2">
              <span className="text-sm font-medium text-text-secondary">昵称</span>
              <input className="w-full rounded-2xl border-none bg-background-light dark:bg-background-dark py-4 px-5 focus:ring-2 focus:ring-primary/50" placeholder="给它起个可爱的名字" />
            </label>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <span className="text-sm font-medium text-text-secondary">种类</span>
                <select className="w-full appearance-none rounded-2xl border-none bg-background-light dark:bg-background-dark py-4 px-5">
                  <option>猫咪 🐱</option>
                  <option>狗狗 🐶</option>
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-sm font-medium text-text-secondary">性别</span>
                <div className="flex rounded-2xl bg-background-light dark:bg-background-dark p-1 h-[56px]">
                  <button className="flex-1 bg-white dark:bg-surface-dark rounded-xl text-primary font-bold shadow-sm">公</button>
                  <button className="flex-1 text-text-secondary font-bold">母</button>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <label className="flex flex-col gap-2">
                <span className="text-sm font-medium text-text-secondary">品种</span>
                <input className="w-full rounded-2xl border-none bg-background-light dark:bg-background-dark py-4 px-5" placeholder="如: 中华田园猫" />
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-sm font-medium text-text-secondary">年龄</span>
                <input className="w-full rounded-2xl border-none bg-background-light dark:bg-background-dark py-4 px-5" placeholder="如: 2岁" />
              </label>
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <h3 className="text-lg font-bold">它的故事</h3>
          <div className="bg-white dark:bg-surface-dark rounded-3xl p-5 shadow-sm">
            <textarea className="w-full min-h-[140px] resize-none border-none bg-transparent p-0 text-base focus:ring-0" placeholder="讲讲它的性格、习惯和救助经历..."></textarea>
            <div className="flex justify-end pt-2 text-xs text-text-secondary">0/500</div>
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <h3 className="text-lg font-bold">健康与要求</h3>
          <div className="bg-white dark:bg-surface-dark rounded-3xl p-5 shadow-sm flex flex-wrap gap-3">
            {['已绝育', '已免疫', '已驱虫', '仅限同城', '接受回访', '签订协议'].map(tag => (
              <button key={tag} className="px-4 py-2 rounded-full border border-stone-100 dark:border-stone-800 bg-background-light dark:bg-background-dark text-sm font-medium text-text-secondary hover:text-primary hover:border-primary transition-colors">{tag}</button>
            ))}
          </div>
        </section>
      </main>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background-light to-transparent pb-8">
        <button onClick={() => navigate('/my-posts')} className="w-full h-14 bg-primary text-white font-bold rounded-full shadow-lg flex items-center justify-center gap-2 transition-transform active:scale-95">
          <span className="material-symbols-outlined">pets</span>
          立即发布
        </button>
      </div>
    </div>
  );
};

export default PostPet;
