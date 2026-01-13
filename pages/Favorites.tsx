
import React from 'react';
import { Link } from 'react-router-dom';
import { MOCK_PETS } from '../constants';
import { useApp } from '../App';

const Favorites: React.FC = () => {
  const { favorites, toggleFavorite } = useApp();
  const favoritePets = MOCK_PETS.filter(p => favorites.includes(p.id));

  return (
    <div className="pb-24 flex flex-col min-h-screen bg-background-light dark:bg-background-dark">
      <header className="sticky top-0 z-50 flex items-center justify-between bg-surface-light dark:bg-surface-dark backdrop-blur-md px-4 py-3 border-b border-gray-100">
        <div className="w-10"></div>
        <h2 className="text-lg font-bold flex-1 text-center">我的收藏</h2>
        <div className="w-10 flex justify-end">
          <span className="material-symbols-outlined">search</span>
        </div>
      </header>

      <main className="flex-1 px-4 py-4">
        {favoritePets.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-text-secondary opacity-50">
            <span className="material-symbols-outlined text-6xl mb-4">favorite_border</span>
            <p className="text-lg font-medium">还没有收藏的毛孩子</p>
            <Link to="/" className="text-primary mt-2 font-bold underline">去首页逛逛</Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {favoritePets.map(pet => (
              <div key={pet.id} className="bg-white dark:bg-surface-dark rounded-xl overflow-hidden shadow-sm flex flex-col group">
                <Link to={`/pet/${pet.id}`} className="relative aspect-[4/5] overflow-hidden">
                  <img src={pet.images[0]} className="w-full h-full object-cover transition-transform group-hover:scale-105" alt={pet.name} />
                  <button 
                    onClick={(e) => { e.preventDefault(); toggleFavorite(pet.id); }}
                    className="absolute top-2 right-2 flex items-center justify-center w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm shadow-sm"
                  >
                    <span className="material-symbols-outlined text-primary text-[20px] fill-1">favorite</span>
                  </button>
                </Link>
                <div className="p-3 flex flex-col gap-2">
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold">{pet.name}</h3>
                    <div className="flex items-center justify-center size-5 rounded-full bg-blue-100">
                      <span className="material-symbols-outlined text-blue-500 text-[14px]">male</span>
                    </div>
                  </div>
                  <div className="flex gap-1.5">
                    <span className="px-2 py-0.5 rounded-md bg-orange-50 text-orange-600 text-xs font-medium">{pet.age}</span>
                    <span className="px-2 py-0.5 rounded-md bg-gray-100 text-gray-500 text-xs font-medium">{pet.breed}</span>
                  </div>
                  <div className="flex items-center gap-1 text-text-secondary text-xs">
                    <span className="material-symbols-outlined text-[14px]">location_on</span>
                    <p className="truncate">{pet.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Favorites;
