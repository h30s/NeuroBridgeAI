import React from 'react';



interface DemoModeToggleProps {
    isEnabled: boolean;
    onToggle: (enabled: boolean) => void;
}

export const DemoModeToggle: React.FC<DemoModeToggleProps> = ({ isEnabled, onToggle }) => {
    return (
        <div className={`relative group transition-all duration-300 ${isEnabled
                ? 'glass bg-purple-500/10 border-purple-500/30 shadow-[0_0_20px_rgba(168,85,247,0.15)]'
                : 'glass bg-white/5 border-white/10 hover:bg-white/10'
            } p-4 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4 overflow-hidden`}
            role="region" aria-label="Demo mode settings">

            {/* Background Gradient Effect */}
            <div className={`absolute inset-0 bg-gradient-to-r from-purple-500/10 via-transparent to-blue-500/10 opacity-0 transition-opacity duration-500 pointer-events-none ${isEnabled ? 'opacity-100' : 'group-hover:opacity-30'}`} />

            <div className="flex items-center gap-4 cursor-pointer relative z-10 w-full sm:w-auto" onClick={() => onToggle(!isEnabled)}>
                <div className="flex items-center gap-3 flex-1">
                    <div className={`p-2.5 rounded-lg transition-colors ${isEnabled ? 'bg-purple-500 text-white shadow-lg shadow-purple-500/20' : 'bg-white/10 text-gray-400'}`}>
                        <span className="text-xl" aria-hidden="true">{isEnabled ? '🚀' : '🎭'}</span>
                    </div>
                    <div className="flex flex-col">
                        <span className={`font-bold text-base transition-colors ${isEnabled ? 'text-white' : 'text-gray-300'}`}>
                            Demo Mode
                        </span>
                        <span className="text-xs text-gray-400">
                            {isEnabled ? 'Simulated AI features active' : 'Use live Azure services'}
                        </span>
                    </div>
                </div>

                <div className={`relative inline-flex h-7 w-12 items-center rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-black ${isEnabled ? 'bg-gradient-to-r from-purple-600 to-blue-600' : 'bg-gray-700'
                    }`}>
                    <span
                        className={`${isEnabled ? 'translate-x-6' : 'translate-x-1'} 
                        inline-block h-5 w-5 transform rounded-full bg-white shadow-md transition-transform duration-300`}
                    />
                </div>
            </div>

            {isEnabled && (
                <div className="relative z-10 text-xs text-purple-200 bg-purple-500/10 border border-purple-500/20 px-3 py-2 rounded-lg flex-1 text-center sm:text-left w-full sm:w-auto animate-fadeIn flex items-center gap-2">
                    <span className="text-lg">✨</span>
                    <span>Enhanced predictions & browser speech enabled</span>
                </div>
            )}
        </div>
    );
};

