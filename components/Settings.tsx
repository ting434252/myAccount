import React, { useState } from 'react';
import { Icons } from './Icons';
import { CategoryConfig } from '../types';

const SettingsItem = ({ icon, label, subLabel, onClick, isDestructive }: any) => (
    <button onClick={onClick} className={`w-full py-4 flex items-center justify-between group transition-colors ${isDestructive ? 'text-muji-red hover:bg-red-50/50 rounded-lg px-2 -mx-2' : 'hover:bg-white/60 rounded-lg px-2 -mx-2'}`}>
        <div className="flex items-center gap-4"><div className={`${isDestructive ? 'text-muji-red' : 'text-gray-400 group-hover:text-muji-ink'} transition-colors`}>{icon}</div><div className="text-left"><span className={`block text-sm font-bold ${isDestructive ? 'text-muji-red' : 'text-muji-text'}`}>{label}</span>{subLabel && <span className="text-[10px] text-gray-400 block mt-0.5">{subLabel}</span>}</div></div>
        {!isDestructive && <Icons.ChevronRight size={16} className="text-gray-300"/>}
    </button>
);

const CategorySettings = ({ categories, onAdd, onRemove, setCategories }: any) => {
    const [activeTab, setActiveTab] = useState<'expense' | 'income'>('expense');
    const [newCat, setNewCat] = useState('');
    const handleAdd = () => { if(newCat.trim()) { onAdd(activeTab, newCat.trim()); setNewCat(''); } };
    
    const moveItem = (index: number, direction: number) => {
        const list = [...categories[activeTab]];
        if (direction === -1 && index > 0) {
            [list[index], list[index-1]] = [list[index-1], list[index]];
        } else if (direction === 1 && index < list.length - 1) {
            [list[index], list[index+1]] = [list[index+1], list[index]];
        }
        setCategories((prev: any) => ({...prev, [activeTab]: list}));
    };

    return (
        <div className="space-y-6 animate-fade-in h-full flex flex-col">
            <div className="bg-white p-1 rounded-xl flex shadow-inner border border-gray-100">
                <button onClick={()=>setActiveTab('expense')} className={`flex-1 py-2.5 text-xs font-medium rounded-lg transition-all duration-300 ${activeTab==='expense' ? 'bg-muji-ink text-white shadow-md' : 'text-gray-400 hover:bg-gray-50'}`}>支出</button>
                <button onClick={()=>setActiveTab('income')} className={`flex-1 py-2.5 text-xs font-medium rounded-lg transition-all duration-300 ${activeTab==='income' ? 'bg-muji-ink text-white shadow-md' : 'text-gray-400 hover:bg-gray-50'}`}>收入</button>
            </div>
            <div className="bg-white p-2 rounded-xl shadow-sm border border-gray-100 flex items-center gap-2">
                <input value={newCat} onChange={e=>setNewCat(e.target.value)} onKeyDown={e=> e.key === 'Enter' && handleAdd()} placeholder="輸入新類別..." className="flex-1 min-w-0 bg-transparent px-3 py-2 text-sm text-muji-text outline-none placeholder-gray-300"/>
                <button onClick={handleAdd} disabled={!newCat.trim()} className="w-10 h-10 flex-shrink-0 flex items-center justify-center bg-muji-paper text-muji-ink rounded-lg hover:bg-muji-ink hover:text-white disabled:opacity-50 transition-all"><Icons.Plus size={20}/></button>
            </div>
            <div className="flex-1 overflow-y-auto pr-1">
                <div className="flex flex-col gap-2 content-start">
                    {categories[activeTab].map((cat: string, index: number) => (
                        <div key={cat} className="group flex items-center justify-between bg-white border border-gray-100 px-4 py-3 rounded-xl shadow-sm">
                            <span className="text-sm text-gray-600 font-medium">{cat}</span>
                            <div className="flex items-center gap-1">
                                <button onClick={()=>moveItem(index, -1)} disabled={index===0} className="p-1 text-gray-300 hover:text-muji-ink disabled:opacity-30"><Icons.ArrowUp size={14}/></button>
                                <button onClick={()=>moveItem(index, 1)} disabled={index===categories[activeTab].length-1} className="p-1 text-gray-300 hover:text-muji-ink disabled:opacity-30"><Icons.ArrowDown size={14}/></button>
                                <div className="w-[1px] h-4 bg-gray-200 mx-1"></div>
                                <button onClick={()=>onRemove(activeTab, cat)} className="w-6 h-6 flex items-center justify-center rounded-full text-gray-300 hover:text-red-400 hover:bg-red-50 transition-colors"><Icons.X size={14}/></button>
                            </div>
                        </div>
                    ))}
                    {categories[activeTab].length === 0 && <div className="w-full text-center py-10 text-gray-300 space-y-2"><div className="w-12 h-12 rounded-full bg-white flex items-center justify-center border border-gray-100 mx-auto"><Icons.List size={20} className="opacity-20"/></div><span className="text-xs tracking-widest">暫無類別</span></div>}
                </div>
            </div>
        </div>
    );
};

const PlayerSettings = ({ players, onAdd, onRemove, setPlayers }: any) => {
    const [newPlayer, setNewPlayer] = useState('');
    const handleAdd = () => { if(newPlayer.trim()) { onAdd(newPlayer.trim()); setNewPlayer(''); } };
    
    const moveItem = (index: number, direction: number) => {
        const list = [...players];
        if (direction === -1 && index > 0) {
            [list[index], list[index-1]] = [list[index-1], list[index]];
        } else if (direction === 1 && index < list.length - 1) {
            [list[index], list[index+1]] = [list[index+1], list[index]];
        }
        setPlayers(list);
    };

    return (
        <div className="space-y-6 animate-fade-in h-full flex flex-col">
            <div className="bg-white p-2 rounded-xl shadow-sm border border-gray-100 flex items-center gap-2">
                <input value={newPlayer} onChange={e=>setNewPlayer(e.target.value)} onKeyDown={e=> e.key === 'Enter' && handleAdd()} placeholder="輸入麻友名字..." className="flex-1 min-w-0 bg-transparent px-3 py-2 text-sm text-muji-text outline-none placeholder-gray-300"/>
                <button onClick={handleAdd} disabled={!newPlayer.trim()} className="w-10 h-10 flex-shrink-0 flex items-center justify-center bg-muji-paper text-muji-ink rounded-lg hover:bg-muji-ink hover:text-white disabled:opacity-50 transition-all"><Icons.Plus size={20}/></button>
            </div>
            <div className="flex-1 overflow-y-auto pr-1">
                <div className="grid grid-cols-3 gap-2 content-start">
                    {players.map((p: string, index: number) => (
                        <div key={p} className="group relative bg-white border border-gray-100 px-2 py-3 rounded-xl shadow-sm text-center flex flex-col items-center justify-between min-h-[80px]">
                            <span className="text-sm text-gray-600 font-medium break-all">{p}</span>
                            <div className="flex items-center justify-center gap-1 mt-2 w-full">
                                <button onClick={()=>moveItem(index, -1)} disabled={index===0} className="text-gray-300 hover:text-muji-ink disabled:opacity-30"><Icons.ArrowLeft size={12}/></button>
                                    <button onClick={()=>onRemove(p)} className="text-gray-300 hover:text-red-400 hover:bg-red-50 rounded-full p-0.5 transition-colors"><Icons.X size={12}/></button>
                                <button onClick={()=>moveItem(index, 1)} disabled={index===players.length-1} className="text-gray-300 hover:text-muji-ink disabled:opacity-30"><Icons.ArrowUp size={12} className="rotate-90"/></button>
                            </div>
                        </div>
                    ))}
                    {players.length === 0 && <div className="col-span-3 w-full text-center py-10 text-gray-300 text-xs tracking-widest">暫無麻友</div>}
                </div>
            </div>
        </div>
    );
};

export { SettingsItem, CategorySettings, PlayerSettings };
