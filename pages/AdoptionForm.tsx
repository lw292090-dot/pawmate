
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const AdoptionForm: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="relative mx-auto flex h-full min-h-screen w-full flex-col overflow-hidden bg-background-light dark:bg-background-dark shadow-xl">
      <header className="sticky top-0 z-10 flex items-center justify-between bg-background-light/95 dark:bg-background-dark/95 px-4 py-4 backdrop-blur-sm">
        <button onClick={() => navigate(-1)} className="flex h-10 w-10 items-center justify-center rounded-full bg-white dark:bg-stone-850 shadow-sm ring-1 ring-slate-900/5">
          <span className="material-symbols-outlined text-xl">arrow_back_ios_new</span>
        </button>
        <h1 className="flex-1 text-center text-lg font-bold tracking-tight">申请领养</h1>
        <div className="w-10"></div> 
      </header>

      <main className="flex-1 overflow-y-auto px-5 pb-32 pt-2 no-scrollbar">
        <div className="mb-8">
          <div className="mb-3 flex items-end justify-between">
            <div className="flex flex-col">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">进度</span>
              <span className="text-xl font-bold">第 2/3 步</span>
            </div>
            <span className="mb-1 text-sm font-medium text-primary">快要完成啦！</span>
          </div>
          <div className="h-3 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800">
            <div className="h-full w-2/3 rounded-full bg-primary transition-all duration-500"></div>
          </div>
        </div>

        <div className="mb-8">
          <label className="mb-4 block text-lg font-bold leading-tight">你以前养过宠物吗？</label>
          <div className="flex flex-wrap gap-3">
            <label className="group relative flex cursor-pointer items-center justify-center rounded-full border-2 border-primary bg-primary/10 px-5 py-2.5">
              <input checked className="sr-only" name="experience" type="radio" onChange={() => {}} />
              <span className="text-sm font-semibold text-primary">有经验</span>
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-white shadow-sm">
                <span className="material-symbols-outlined text-[14px] font-bold">check</span>
              </span>
            </label>
            <label className="flex cursor-pointer items-center justify-center rounded-full border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-850 px-5 py-2.5">
              <input className="sr-only" name="experience" type="radio" onChange={() => {}} />
              <span className="text-sm font-medium text-text-secondary">第一次养宠</span>
            </label>
          </div>
        </div>

        <div className="mb-8">
          <label className="mb-4 block text-lg font-bold leading-tight">你的居住环境？</label>
          <div className="relative">
            <select className="w-full appearance-none rounded-2xl border-0 bg-white dark:bg-stone-850 px-5 py-4 text-base font-medium shadow-sm ring-1 ring-inset ring-stone-200 dark:ring-stone-700 focus:ring-2 focus:ring-primary">
              <option disabled value="">选择住房类型</option>
              <option value="house_yard">带院子的房子</option>
              <option value="apartment">公寓 / 楼房</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4 text-slate-500">
              <span className="material-symbols-outlined">expand_more</span>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <label className="mb-4 block text-lg font-bold leading-tight">你的工作性质？</label>
          <div className="grid grid-cols-2 gap-3">
            {['远程办公', '坐班'].map((job, idx) => (
              <label key={job} className="relative flex cursor-pointer flex-col rounded-2xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-850 p-4 shadow-sm">
                <input className="peer sr-only" name="work" type="radio" onChange={() => {}} />
                <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-full ${idx === 0 ? 'bg-orange-100 text-orange-600' : 'bg-blue-100 text-blue-600'}`}>
                  <span className="material-symbols-outlined">{idx === 0 ? 'home_work' : 'business_center'}</span>
                </div>
                <span className="font-bold">{job}</span>
                <span className="text-xs text-slate-500">{idx === 0 ? '总是在家' : '全天在外'}</span>
                <div className="absolute inset-0 rounded-2xl ring-2 ring-primary opacity-0 peer-checked:opacity-100"></div>
              </label>
            ))}
          </div>
        </div>

        <div className="mb-4">
          <label className="mb-2 block text-lg font-bold leading-tight">为什么想领养？</label>
          <textarea className="w-full resize-none rounded-2xl border-0 bg-white dark:bg-stone-850 p-5 text-base shadow-sm ring-1 ring-stone-200 dark:ring-stone-700 placeholder:text-slate-400 focus:ring-2 focus:ring-primary" placeholder="比如：我一直想找个伴陪我晨跑……" rows={5}></textarea>
        </div>
      </main>

      <div className="absolute bottom-0 left-0 right-0 border-t border-stone-100 dark:border-stone-800 bg-white/90 dark:bg-stone-900/90 p-5 backdrop-blur-md">
        <button onClick={() => navigate('/profile')} className="flex w-full items-center justify-center gap-2 rounded-full bg-primary py-4 text-center font-bold text-white shadow-lg transition-transform active:scale-[0.98]">
          <span>提交申请</span>
          <span className="material-symbols-outlined text-xl">arrow_forward</span>
        </button>
      </div>
    </div>
  );
};

export default AdoptionForm;
