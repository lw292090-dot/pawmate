
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { fetchPetById } from '../services/api';
import { Pet } from '../types';
import { useApp } from '../App';

const PetDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toggleFavorite, favorites } = useApp();
  const [pet, setPet] = useState<Pet | undefined>(undefined);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    const loadPet = async () => {
      setLoading(true);
      const data = await fetchPetById(id);
      setPet(data);
      setLoading(false);
    };
    loadPet();
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p>正在加载...</p>
        </div>
      </div>
    );
  }

  if (!pet) return <div className="p-10 text-center">Pet not found</div>;

  return (
    <div className="pb-32 bg-background-light dark:bg-background-dark min-h-screen relative">
      <div className="fixed top-0 left-0 right-0 z-20 flex items-center justify-between p-4 pt-12">
        <button onClick={() => navigate(-1)} className="flex size-10 items-center justify-center rounded-full bg-white/20 backdrop-blur-md text-white">
          <span className="material-symbols-outlined text-[24px]">arrow_back</span>
        </button>
        <div className="flex gap-3">
          <button className="flex size-10 items-center justify-center rounded-full bg-white/20 backdrop-blur-md text-white">
            <span className="material-symbols-outlined text-[24px]">share</span>
          </button>
          <button
            onClick={() => toggleFavorite(pet.id)}
            className="flex size-10 items-center justify-center rounded-full bg-white/20 backdrop-blur-md text-white"
          >
            <span className={`material-symbols-outlined text-[24px] ${favorites.includes(pet.id) ? 'fill-1 text-primary' : ''}`}>favorite</span>
          </button>
        </div>
      </div>

      <div className="relative w-full aspect-[4/5] rounded-b-[2.5rem] overflow-hidden shadow-sm">
        <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar w-full h-full">
          {pet.images.map((img, i) => (
            <div key={i} className="w-full flex-shrink-0 snap-center h-full">
              <img src={img} className="w-full h-full object-cover" alt={`${pet.name} ${i}`} />
            </div>
          ))}
        </div>
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 p-2 rounded-full bg-black/10 backdrop-blur-sm">
          {pet.images.map((_, i) => (
            <div key={i} className={`w-2.5 h-2.5 rounded-full ${i === 0 ? 'bg-white' : 'bg-white/50'}`}></div>
          ))}
        </div>
      </div>

      <div className="px-5 pt-6 flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">{pet.name}</h1>
            <p className="text-text-secondary font-medium text-base mt-1">{pet.breed} • {pet.age}</p>
          </div>
          <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px]">{pet.gender === '公' ? 'male' : 'female'}</span> {pet.gender}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mt-4">
          {pet.isVaccinated && (
            <span className="inline-flex items-center rounded-full bg-green-50 dark:bg-green-900/30 px-3 py-1.5 text-xs font-semibold text-green-700 dark:text-green-300 ring-1 ring-inset ring-green-600/20">
              <span className="material-symbols-outlined text-[14px] mr-1">vaccines</span> 已接种疫苗
            </span>
          )}
          {pet.isNeutered && (
            <span className="inline-flex items-center rounded-full bg-blue-50 dark:bg-blue-900/30 px-3 py-1.5 text-xs font-semibold text-blue-700 dark:text-blue-300 ring-1 ring-inset ring-blue-700/10">
              <span className="material-symbols-outlined text-[14px] mr-1">medical_services</span> 已绝育
            </span>
          )}
          {pet.isFriendly && (
            <span className="inline-flex items-center rounded-full bg-purple-50 dark:bg-purple-900/30 px-3 py-1.5 text-xs font-semibold text-purple-700 dark:text-purple-300 ring-1 ring-inset ring-purple-700/10">
              <span className="material-symbols-outlined text-[14px] mr-1">sentiment_satisfied</span> 性格友好
            </span>
          )}
        </div>

        <div className="flex items-center justify-between p-3 rounded-2xl bg-white dark:bg-white/5 shadow-sm border border-stone-100 dark:border-white/10">
          <div className="flex items-center gap-3">
            <img src={pet.rescuer.avatar} alt={pet.rescuer.name} className="size-12 rounded-full border-2 border-primary/20 object-cover" />
            <div>
              <p className="text-sm font-bold">{pet.rescuer.name}</p>
              <p className="text-xs text-text-secondary">{pet.rescuer.postedAt}发布</p>
            </div>
          </div>
          <button className="size-10 flex items-center justify-center rounded-full bg-stone-100 dark:bg-white/10 text-stone-600 dark:text-stone-300">
            <span className="material-symbols-outlined text-[20px]">chat_bubble</span>
          </button>
        </div>

        <div className="space-y-2">
          <h2 className="text-lg font-bold">关于我</h2>
          <p className="text-base text-text-secondary leading-relaxed">{pet.about}</p>
        </div>

        <div className="space-y-3">
          <h2 className="text-lg font-bold">健康信息</h2>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white dark:bg-white/5 p-4 rounded-2xl border border-stone-100 dark:border-white/10 flex flex-col gap-1">
              <span className="text-xs text-text-secondary uppercase tracking-wider font-semibold">体重</span>
              <span className="text-lg font-bold">{pet.weight || '28 kg'}</span>
            </div>
            <div className="bg-white dark:bg-white/5 p-4 rounded-2xl border border-stone-100 dark:border-white/10 flex flex-col gap-1">
              <span className="text-xs text-text-secondary uppercase tracking-wider font-semibold">身高</span>
              <span className="text-lg font-bold">{pet.height || '58 cm'}</span>
            </div>
          </div>
          <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-2xl flex items-start gap-3">
            <span className="material-symbols-outlined text-green-600 dark:text-green-400 mt-0.5">check_circle</span>
            <div>
              <p className="text-sm font-bold text-green-800 dark:text-green-300">健康状况良好</p>
              <p className="text-xs text-green-700 dark:text-green-400 mt-1">疫苗接种齐全。无已知过敏史或慢性病。</p>
            </div>
          </div>
        </div>

        <div className="space-y-3 pb-8">
          <h2 className="text-lg font-bold">领养要求</h2>
          <ul className="space-y-3">
            {pet.requirements.map((req, i) => (
              <li key={i} className="flex items-center gap-3 text-text-secondary">
                <div className="size-8 rounded-full bg-orange-100 dark:bg-primary/20 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-primary text-[18px]">
                    {i === 0 ? 'fence' : i === 1 ? 'pets' : 'schedule'}
                  </span>
                </div>
                <span className="text-sm font-medium">{req}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 dark:bg-[#1a150e]/90 backdrop-blur-lg border-t border-stone-100 dark:border-white/5 z-10 safe-area-bottom">
        <Link
          to={`/adoption-form/${pet.id}`}
          className="w-full bg-primary hover:bg-orange-600 text-white font-bold h-14 rounded-full shadow-lg shadow-orange-500/30 flex items-center justify-center gap-2 transition-all transform active:scale-[0.98]"
        >
          <span className="material-symbols-outlined">pets</span>
          领养 {pet.name}
        </Link>
      </div>
    </div>
  );
};

export default PetDetail;
