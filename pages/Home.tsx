
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchPets } from '../services/api';
import { Pet, Species, Gender } from '../types';
import { useApp } from '../App';

const Home: React.FC = () => {
  const { toggleFavorite, favorites } = useApp();
  const [selectedSpecies, setSelectedSpecies] = useState<Species | 'all'>('all');
  const [pets, setPets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPets = async () => {
      setLoading(true);
      const data = await fetchPets();
      setPets(data);
      setLoading(false);
    };
    loadPets();
  }, []);

  const filteredPets = selectedSpecies === 'all'
    ? pets
    : pets.filter(p => p.species === selectedSpecies);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-text-secondary">正在寻找小伙伴...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-24">
      <header className="sticky top-0 z-30 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md transition-colors p-4">
        <div className="flex items-center justify-between pb-2">
          <div className="flex flex-col">
            <h2 className="text-text-main dark:text-white text-xl font-bold leading-tight">你好，Sarah！👋</h2>
            <p className="text-text-secondary text-sm font-medium">让我们找到你的新伙伴。</p>
          </div>
          <Link to="/profile" className="size-10 rounded-full border-2 border-white dark:border-[#3a2e22] shadow-sm overflow-hidden">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxJStmMSJ0okGQstXPTW-6wWe7oSpMhXrE_tymck39siJk9oDXBWhAH9-D8lO3XV4sgW_0DFeaz6MD5m4FrYxH_tJtQVRsCuIyI44OtcbVjBcu7Jhu_KB5xZ-hX6DCCYlevKRzdWJf1pAeu5iW7X9GH9hHMCVbgLoy_vwzAHmAmLglHEzJRqwii5QiJ8N_XO1pD49U0_Fg_lp5XM7CsakEbFk_xL8rX9Piodcak0py64MYxPeh_p-E_e5d078DKAaPePteLwrPtNI" alt="Avatar" className="w-full h-full object-cover" />
          </Link>
        </div>
        <div className="pt-2">
          <div className="flex items-center bg-white dark:bg-surface-dark rounded-xl px-4 py-3 border border-transparent focus-within:border-primary/50 transition-colors shadow-sm">
            <span className="material-symbols-outlined text-text-secondary mr-2">search</span>
            <input className="flex-1 bg-transparent border-none focus:ring-0 text-base placeholder:text-gray-400" placeholder="搜索名字或品种" />
            <button className="flex items-center justify-center size-8 rounded-full bg-primary text-white">
              <span className="material-symbols-outlined text-[18px]">tune</span>
            </button>
          </div>
        </div>
      </header>

      <div className="flex gap-3 px-4 py-2 overflow-x-auto no-scrollbar scroll-smooth">
        <button
          onClick={() => setSelectedSpecies('all')}
          className={`flex h-10 shrink-0 items-center gap-2 rounded-full px-5 transition-all ${selectedSpecies === 'all' ? 'bg-primary text-white shadow-md' : 'bg-white dark:bg-surface-dark border border-stone-100 dark:border-stone-800 text-text-main dark:text-white'}`}
        >
          <span className="material-symbols-outlined text-[20px]">grid_view</span>
          <span className="text-sm font-bold">全部</span>
        </button>
        {Object.values(Species).map(s => (
          <button
            key={s}
            onClick={() => setSelectedSpecies(s)}
            className={`flex h-10 shrink-0 items-center gap-2 rounded-full px-5 transition-all ${selectedSpecies === s ? 'bg-primary text-white shadow-md' : 'bg-white dark:bg-surface-dark border border-stone-100 dark:border-stone-800 text-text-main dark:text-white'}`}
          >
            <span className="material-symbols-outlined text-[20px]">{s === Species.DOG ? 'pets' : s === Species.CAT ? 'emoji_nature' : 'cruelty_free'}</span>
            <span className="text-sm font-bold">{s}</span>
          </button>
        ))}
      </div>

      <section className="mt-4">
        <div className="flex items-center justify-between px-4 pb-3 pt-2">
          <h2 className="text-[22px] font-bold">正在找家的伙伴</h2>
          <a className="text-primary text-sm font-bold" href="#">查看全部</a>
        </div>
        <div className="flex overflow-x-auto no-scrollbar px-4 pb-4 gap-4 snap-x">
          {filteredPets.length > 0 ? filteredPets.map(pet => (
            <div key={pet.id} className="snap-start flex flex-col gap-3 rounded-2xl bg-white dark:bg-surface-dark p-3 shadow-sm min-w-[240px] w-[240px] group">
              <Link to={`/pet/${pet.id}`} className="relative w-full aspect-[4/5] overflow-hidden rounded-xl">
                <img src={pet.images[0]} alt={pet.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute top-2 right-2 z-20">
                  <button
                    onClick={(e) => { e.preventDefault(); toggleFavorite(pet.id); }}
                    className={`flex size-9 items-center justify-center rounded-full bg-white/30 backdrop-blur-sm transition-colors text-white ${favorites.includes(pet.id) ? 'text-primary' : ''}`}
                  >
                    <span className={`material-symbols-outlined text-[20px] ${favorites.includes(pet.id) ? 'fill-1' : ''}`}>favorite</span>
                  </button>
                </div>
                <div className="absolute bottom-2 left-2 z-20">
                  <span className="inline-flex items-center rounded-lg bg-black/40 backdrop-blur-md px-2 py-1 text-xs font-medium text-white ring-1 ring-inset ring-white/10">
                    <span className="material-symbols-outlined text-[14px] mr-1">location_on</span> {pet.distance || '未知距离'}
                  </span>
                </div>
              </Link>
              <div>
                <div className="flex items-center justify-between">
                  <p className="text-xl font-bold">{pet.name}</p>
                  <span className={`material-symbols-outlined ${pet.gender === Gender.FEMALE ? 'text-pink-400' : 'text-blue-400'}`}>
                    {pet.gender === Gender.FEMALE ? 'female' : 'male'}
                  </span>
                </div>
                <p className="text-text-secondary text-sm font-medium mt-1">{pet.breed} • {pet.age}</p>
              </div>
            </div>
          )) : (
            <div className="w-full text-center text-gray-400 py-10">
              这里暂时没有小动物...
            </div>
          )}
        </div>
      </section>

      <section className="mt-2">
        <h2 className="text-[22px] font-bold px-4 pb-4">离你最近</h2>
        <div className="grid grid-cols-2 gap-4 px-4 pb-4">
          {pets.slice(0, 4).map(pet => (
            <div key={pet.id + '_nearby'} className="flex flex-col gap-2 rounded-2xl bg-white dark:bg-surface-dark p-2 shadow-sm group">
              <Link to={`/pet/${pet.id}`} className="relative w-full aspect-square rounded-xl overflow-hidden">
                <img src={pet.images[0]} alt={pet.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <button
                  onClick={(e) => { e.preventDefault(); toggleFavorite(pet.id); }}
                  className="absolute top-2 right-2 z-20 flex size-7 items-center justify-center rounded-full bg-black/20 backdrop-blur-sm text-white"
                >
                  <span className={`material-symbols-outlined text-[16px] ${favorites.includes(pet.id) ? 'fill-1 text-primary' : ''}`}>favorite</span>
                </button>
              </Link>
              <div className="px-1 pb-1">
                <div className="flex justify-between items-start">
                  <p className="text-lg font-bold truncate">{pet.name}</p>
                  <span className="text-xs font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 px-1.5 py-0.5 rounded-md mt-0.5">{pet.gender === Gender.MALE ? '公' : '母'}</span>
                </div>
                <p className="text-text-secondary text-xs font-medium">{pet.breed} • {pet.age}</p>
                <p className="text-text-secondary/70 text-xs mt-1 flex items-center gap-0.5"><span className="material-symbols-outlined text-[12px]">location_on</span> {pet.distance || '未知'}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
