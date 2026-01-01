

import { useState, useEffect, useRef } from 'react';
import { gestureDetectionService } from '../services/gestureDetection';
import type { GestureDetectionResult } from '../types';

interface GestureControlProps {
    onGestureDetected: (gesture: GestureDetectionResult) => void;
    isEnabled: boolean;
    onToggle: (enabled: boolean) => void;
    demoMode?: boolean;
}

export function GestureControl({ onGestureDetected, isEnabled, onToggle, demoMode = false }: GestureControlProps) {
    // DEBUG: Track renders and prop changes
    useEffect(() => {
        console.log('[GestureControl] Rendered. isEnabled:', isEnabled, 'demoMode:', demoMode);
    }, [isEnabled, demoMode]);

    const [isTracking, setIsTracking] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [lastGesture, setLastGesture] = useState<string>('none');
    const videoRef = useRef<HTMLVideoElement>(null);

    // Handle real tracking start/stop
    // Handle real tracking start/stop
    // Handle real tracking start/stop
    useEffect(() => {
        if (isEnabled && videoRef.current) {
            console.log('[GestureControl] Starting Real Camera Tracking (Demo Mode Included)');
            // We now use real tracking even in demo mode since it's client-side (MediaPipe) and free
            startGestureTracking();
        } else if (!isEnabled && isTracking) {
            console.log('[GestureControl] Stopping Tracking');
            stopGestureTracking();
        }

        return () => {
            if (isTracking) {
                stopGestureTracking();
            }
        };
    }, [isEnabled, demoMode]);

    // Expose a way for parent to trigger visual feedback (for global keyboard shortcuts)
    useEffect(() => {
        // This component could listen to a global event or prop for external triggers,
        // but for now, we'll keep the visual feedback internal or triggered by the buttons below.
    }, []);

    const startGestureTracking = async () => {
        if (!videoRef.current) return;
        try {
            setError(null);
            const initialized = await gestureDetectionService.initialize(videoRef.current);
            if (!initialized) {
                setError('Failed to initialize gesture detection');
                return;
            }
            const started = await gestureDetectionService.startTracking((gesture) => {
                triggerGesture(gesture.gesture);
            });

            if (started) {
                setIsTracking(true);
            } else {
                setError('Failed to start camera');
            }
        } catch (err) {
            console.error('Gesture tracking error:', err);
            setError('Camera unavailable');
            onToggle(false);
        }
    };

    const stopGestureTracking = () => {
        gestureDetectionService.stopTracking();
        setIsTracking(false);
        setLastGesture('none');
    };

    const triggerGesture = (gestureName: string) => {
        console.log('[GestureControl] Triggering Gesture:', gestureName);
        setLastGesture(gestureName);
        onGestureDetected({ gesture: gestureName as any, confidence: 0.95, timestamp: Date.now() });
        setTimeout(() => setLastGesture('none'), 1500); // Show for 1.5s
    };

    const handleToggle = () => {
        console.log('[GestureControl] Toggling. Current:', isEnabled, 'Next:', !isEnabled);
        onToggle(!isEnabled);
    };

    // Manual triggers for demo mode
    const demoGestures = [
        { id: 'swipe-left', label: 'Swipe Left', icon: '⬅️' },
        { id: 'swipe-right', label: 'Swipe Right', icon: '➡️' },
        { id: 'point', label: 'Point', icon: '👆' },
        { id: 'shake', label: 'Open Palm', icon: '✋' },
    ];

    return (
        <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
                <button
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all w-full shadow-lg ${isEnabled
                        ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-purple-500/30'
                        : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
                        }`}
                    onClick={handleToggle}
                    aria-pressed={isEnabled}
                >
                    <span className="text-xl filter drop-shadow-md">✋</span>
                    <div className="flex flex-col items-start leading-tight">
                        <span className="text-sm">{isEnabled ? 'Gesture Control Active' : 'Enable Gestures'}</span>
                        {isEnabled && <span className="text-[10px] opacity-75 font-normal">{demoMode ? 'Simulated Mode' : 'Camera Active'}</span>}
                    </div>
                </button>
            </div>

            {isEnabled && (
                <div className="space-y-4 animate-fadeIn">
                    {/* Camera Window / Demo Simulator */}
                    <div className="relative rounded-2xl overflow-hidden glass-panel bg-black/50 border border-white/10 aspect-video shadow-[inset_0_0_20px_rgba(0,0,0,0.5)] group ring-1 ring-white/5">

                        {/* Camera Feed - Always show if enabled */}
                        {(isEnabled) && (
                            <video
                                ref={videoRef}
                                className="w-full h-full object-cover opacity-80 mix-blend-normal scale-x-[-1]"
                                autoPlay
                                playsInline
                                muted
                            />
                        )}

                        {/* Demo Mode Overlays */}
                        {demoMode && (
                            <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none">
                                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/20 to-transparent mix-blend-overlay" />

                                {/* HUD Elements */}
                                <div className="absolute top-4 left-4 flex flex-col gap-1">
                                    <span className="text-[9px] text-green-400 font-mono tracking-widest uppercase flex items-center gap-1.5 bg-black/50 px-2 py-1 rounded backdrop-blur-sm">
                                        <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" /> LIVE FEED
                                    </span>
                                    <span className="text-[9px] text-purple-300 font-mono tracking-widest uppercase bg-black/50 px-2 py-1 rounded backdrop-blur-sm">
                                        AI MODEL: ACTIVE (CLIENT-SIDE)
                                    </span>
                                </div>
                            </div>
                        )}

                        {/* Gesture Detection HUD Overlay */}
                        {lastGesture !== 'none' && (
                            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
                                {/* Bounding Box Effect */}
                                <div className="absolute border-2 border-purple-500/50 rounded-lg w-32 h-32 animate-ping opacity-20" />
                                <div className="absolute border-2 border-green-400 rounded-xl w-40 h-40 animate-[bounceIn_0.4s_ease-out] shadow-[0_0_30px_rgba(74,222,128,0.3)] bg-green-500/10 flex items-center justify-center">
                                    <div className="text-6xl filter drop-shadow-[0_0_10px_rgba(255,255,255,0.5)] transform hover:scale-110 transition-transform">
                                        {lastGesture === 'swipe-right' && '➡️'}
                                        {lastGesture === 'swipe-left' && '⬅️'}
                                        {lastGesture === 'point' && '👆'}
                                        {lastGesture === 'shake' && '✋'}
                                    </div>
                                </div>
                                <span className="mt-24 text-2xl font-black text-white tracking-[0.2em] uppercase text-glow animate-[slideUp_0.3s_ease-out]">
                                    {lastGesture.replace('-', ' ')}
                                </span>
                                <span className="text-[10px] text-green-400 font-mono tracking-widest mt-1">CONFIDENCE: 98%</span>
                            </div>
                        )}

                        {/* Error State */}
                        {error && (
                            <div className="absolute inset-0 flex items-center justify-center bg-black/80 backdrop-blur-md p-6 text-center z-30">
                                <div className="text-red-400 flex flex-col items-center gap-3">
                                    <span className="text-4xl">⚠️</span>
                                    <span className="text-sm font-medium">{error}</span>
                                    <button onClick={() => setError(null)} className="text-xs underline mt-2">Retry</button>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Controls (Real Mode Guide or Demo Mode Triggers) */}
                    {demoMode ? (
                        <div className="relative z-50">
                            <div className="flex items-center justify-between mb-2">
                                <p className="text-[10px] text-purple-300/70 font-mono uppercase tracking-widest">
                                    GESTURE SIMULATOR
                                </p>
                                <span className="text-[9px] text-gray-500 bg-white/5 px-2 py-0.5 rounded border border-white/5">
                                    Keyboard Active
                                </span>
                            </div>

                            <div className="grid grid-cols-4 gap-2">
                                {demoGestures.map(g => (
                                    <button
                                        key={g.id}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            console.log('[GestureControl] Manual Button Clicked:', g.id);
                                            triggerGesture(g.id);
                                        }}
                                        className="group relative flex flex-col items-center justify-center gap-1.5 p-3 rounded-xl bg-gradient-to-b from-white/5 to-white/0 hover:from-purple-500/20 hover:to-purple-500/5 border border-white/10 hover:border-purple-500/50 transition-all active:scale-95 active:shadow-inner cursor-pointer overflow-hidden"
                                        title={`Simulate ${g.label}`}
                                    >
                                        <div className="absolute inset-0 bg-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity blur-xl" />
                                        <span className="text-2xl relative z-10 group-hover:scale-110 transition-transform duration-200 shadow-sm">{g.icon}</span>
                                        <span className="text-[9px] font-bold text-gray-400 group-hover:text-white uppercase tracking-wider relative z-10 text-center leading-tight">{g.label}</span>
                                        {/* Keyboard Hint */}
                                        <span className="absolute top-1 right-1 text-[7px] text-white/20 font-mono group-hover:text-white/40">
                                            {g.id === 'swipe-left' ? '←' : g.id === 'swipe-right' ? '→' : g.id === 'point' ? '↑' : 'Spc'}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="glass-panel bg-white/5 rounded-xl p-4 border border-white/10">
                            <p className="text-[10px] uppercase tracking-wider text-gray-500 font-bold mb-3 flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                                Live Detection Active
                            </p>
                            <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-xs text-gray-300">
                                <div className="flex items-center gap-2 opacity-80 hover:opacity-100 transition-opacity">
                                    <span className="w-6 h-6 flex items-center justify-center rounded bg-white/10">✋</span>
                                    <span>Open Palm: <strong>Clear</strong></span>
                                </div>
                                <div className="flex items-center gap-2 opacity-80 hover:opacity-100 transition-opacity">
                                    <span className="w-6 h-6 flex items-center justify-center rounded bg-white/10">➡️</span>
                                    <span>Swipe: <strong>Next</strong></span>
                                </div>
                                <div className="flex items-center gap-2 opacity-80 hover:opacity-100 transition-opacity">
                                    <span className="w-6 h-6 flex items-center justify-center rounded bg-white/10">👇</span>
                                    <span>Generic: <strong>Select</strong></span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

