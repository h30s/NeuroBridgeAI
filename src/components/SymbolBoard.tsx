import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DEFAULT_SYMBOLS } from '../config/constants';
import type { Symbol, SymbolCategory } from '../types';

interface SymbolBoardProps {
    onSymbolSelect: (symbol: Symbol) => void;
    selectedSymbols: Symbol[];
    currentCategory?: SymbolCategory | 'all';
    onCategoryChange?: (category: SymbolCategory | 'all') => void;
}

const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.05
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
};

export const SymbolBoard: React.FC<SymbolBoardProps> = ({
    onSymbolSelect,
    selectedSymbols,
    currentCategory,
    onCategoryChange
}) => {
    const [internalCategory, setInternalCategory] = useState<SymbolCategory | 'all'>('common');
    const activeCategory = currentCategory !== undefined ? currentCategory : internalCategory;

    const categories: { value: SymbolCategory | 'all'; label: string; emoji: string }[] = [
        { value: 'common', label: 'Common', emoji: '⭐' },
        { value: 'actions', label: 'Actions', emoji: '🏃' },
        { value: 'people', label: 'People', emoji: '👥' },
        { value: 'emotions', label: 'Emotions', emoji: '😊' },
        { value: 'places', label: 'Places', emoji: '🏠' },
        { value: 'food', label: 'Food', emoji: '🍽️' },
    ];

    const filteredSymbols = activeCategory === 'all'
        ? DEFAULT_SYMBOLS
        : DEFAULT_SYMBOLS.filter(s => s.category === activeCategory);

    const handleCategoryClick = (value: SymbolCategory | 'all') => {
        if (onCategoryChange) {
            onCategoryChange(value);
        } else {
            setInternalCategory(value);
        }
    };

    return (
        <div className="flex flex-col gap-8 w-full" role="region" aria-label="Symbol selection board">
            {/* Category Tabs */}
            <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide px-1" role="tablist">
                {categories.map((cat) => {
                    const isActive = activeCategory === cat.value;
                    return (
                        <motion.button
                            key={cat.value}
                            role="tab"
                            aria-selected={isActive}
                            aria-controls={`symbols-${cat.value}`}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className={`flex items-center gap-2.5 px-5 py-2.5 rounded-full transition-all whitespace-nowrap border backdrop-blur-md ${isActive
                                ? 'bg-gradient-to-r from-[#8b5cf6]/90 to-[#7c3aed]/90 text-white border-white/20 shadow-lg shadow-purple-500/25 ring-1 ring-white/20'
                                : 'bg-white/5 text-gray-400 border-white/10 hover:bg-white/10 hover:text-white hover:border-white/20'
                                }`}
                            onClick={() => handleCategoryClick(cat.value)}
                        >
                            <span className="text-lg filter drop-shadow-sm" aria-hidden="true">{cat.emoji}</span>
                            <span className="font-semibold tracking-wide text-sm">{cat.label}</span>
                        </motion.button>
                    );
                })}
            </div>

            {/* Symbol Grid */}
            <motion.div
                key={activeCategory} // Triggers re-animation on category change
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-4 sm:gap-6"
                id={`symbols-${activeCategory}`}
                role="grid"
                aria-label={`${activeCategory} symbols`}
            >
                <AnimatePresence mode="popLayout">
                    {filteredSymbols.map((symbol) => {
                        const isSelected = selectedSymbols.some(s => s.id === symbol.id);

                        return (
                            <motion.button
                                layout
                                variants={itemVariants}
                                key={symbol.id}
                                whileHover={{
                                    scale: 1.05,
                                    y: -4,
                                    boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)'
                                }}
                                whileTap={{ scale: 0.95 }}
                                className={`
                                    relative flex flex-col items-center justify-center p-6 rounded-2xl aspect-[4/3] transition-colors border group overflow-hidden
                                    ${isSelected
                                        ? 'bg-gradient-to-br from-[#8b5cf6] to-[#6d28d9] text-white border-white/30 shadow-xl shadow-purple-500/40 ring-2 ring-white/20 z-10'
                                        : 'bg-white/5 backdrop-blur-sm border-white/10 hover:border-white/20 text-gray-300 hover:text-white hover:bg-white/10'
                                    }
                                    symbol-button
                                `}
                                onClick={() => onSymbolSelect(symbol)}
                                aria-pressed={isSelected}
                                aria-label={`${symbol.label} symbol`}
                                data-symbol-id={symbol.id}
                                data-symbol-data={JSON.stringify(symbol)}
                            >
                                {/* Selection Indicator */}
                                {isSelected && (
                                    <motion.div
                                        layoutId="selected-indicator"
                                        className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent pointer-events-none"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                    />
                                )}

                                <span className="text-5xl mb-3 filter drop-shadow-lg transform transition-transform group-hover:scale-110 duration-300" aria-hidden="true">
                                    {getSymbolEmoji(symbol.id)}
                                </span>
                                <span className="text-sm font-bold tracking-wide text-center leading-tight">
                                    {symbol.label}
                                </span>
                            </motion.button>
                        );
                    })}
                </AnimatePresence>
            </motion.div>
        </div>
    );
};


// Helper function to get emoji for symbols (simplified visual representation)
function getSymbolEmoji(id: string): string {
    const emojiMap: Record<string, string> = {
        'want': '🙋',
        'need': '🆘',
        'help': '🆘',
        'yes': '✅',
        'no': '❌',
        'please': '🙏',
        'thank-you': '🙏',
        'go': '🚶',
        'stop': '🛑',
        'eat': '🍴',
        'drink': '🥤',
        'play': '🎮',
        'sleep': '😴',
        'mom': '👩',
        'dad': '👨',
        'friend': '👫',
        'teacher': '👨‍🏫',
        'happy': '😊',
        'sad': '😢',
        'angry': '😠',
        'scared': '😨',
        'home': '🏠',
        'school': '🏫',
        'hospital': '🏥',
        'water': '💧',
        'food': '🍽️',
    };
    return emojiMap[id] || '💬';
}
