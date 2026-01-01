import { useState, useEffect, useRef } from 'react';
import { azureVisionService, type GazeTrackingResult } from '../services/azureVision';
import { faceMeshService } from '../services/faceMesh';
// import './GazeTracking.css'; // Removed in favor of Tailwind


interface GazeTrackingProps {
    isEnabled: boolean;
    onToggle: (enabled: boolean) => void;
    onGazeDetected?: (result: GazeTrackingResult) => void;
    demoMode?: boolean;
}

export function GazeTracking({ isEnabled, onToggle, onGazeDetected, demoMode = false }: GazeTrackingProps) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [stream, setStream] = useState<MediaStream | null>(null);
    const [isTracking, setIsTracking] = useState(false);
    const [gazePoint, setGazePoint] = useState<{ x: number; y: number } | null>(null);
    const trackingIntervalRef = useRef<number | null>(null);

    useEffect(() => {
        if (isEnabled) {
            if (demoMode) {
                startDemoTracking();
            } else {
                startGazeTracking();
            }
        } else {
            stopGazeTracking();
        }

        return () => {
            stopGazeTracking();
        };
    }, [isEnabled, demoMode]);

    const startDemoTracking = async () => {
        setIsTracking(true);
        window.addEventListener('mousemove', handleMouseMove);

        // Initialize Real Face Mesh Visualization for "Wow" factor
        if (videoRef.current && canvasRef.current) {
            // Set canvas size to match video aspect ratio (usually 640x480 for webcam)
            canvasRef.current.width = 640;
            canvasRef.current.height = 480;

            const initialized = await faceMeshService.initialize(videoRef.current, canvasRef.current);
            if (initialized) {
                await faceMeshService.startTracking();
            }
        }

        // Simulate "tracking" analyzing loop to consistently update parent
        trackingIntervalRef.current = window.setInterval(() => {
            // In demo mode, we just keep the logic alive
        }, 100);
    };

    const handleMouseMove = (e: MouseEvent) => {
        if (!isEnabled) return;

        const point = { x: e.clientX, y: e.clientY, timestamp: Date.now() };
        setGazePoint(point); // Local visual

        // Pass to parent for selection logic
        onGazeDetected?.({
            gazePoint: point,
            faceRect: { x: 0, y: 0, width: 0, height: 0 }, // Mock
            isLookingAtScreen: true,
            confidence: 0.99
        });
    };

    const startGazeTracking = async () => {
        try {
            const mediaStream = await navigator.mediaDevices.getUserMedia({
                video: {
                    width: { ideal: 640 },
                    height: { ideal: 480 },
                    facingMode: 'user',
                },
            });

            setStream(mediaStream);
            if (videoRef.current) {
                videoRef.current.srcObject = mediaStream;
            }

            setIsTracking(true);

            // Start gaze detection loop (every 500ms to avoid overwhelming the API)
            trackingIntervalRef.current = window.setInterval(async () => {
                if (videoRef.current && videoRef.current.readyState === 4) {
                    const blob = await azureVisionService.videoFrameToBlob(videoRef.current);
                    if (blob) {
                        const result = await azureVisionService.analyzeGaze(blob);
                        if (result) {
                            setGazePoint({ x: result.gazePoint.x, y: result.gazePoint.y });
                            onGazeDetected?.(result);
                        }
                    }
                }
            }, 500); // Check every 500ms
        } catch (error) {
            console.error('Failed to start gaze tracking:', error);
            alert("Camera failed. Use Demo Mode for mouse simulation.");
            onToggle(false);
        }
    };

    const stopGazeTracking = () => {
        if (trackingIntervalRef.current) {
            clearInterval(trackingIntervalRef.current);
            trackingIntervalRef.current = null;
        }

        if (stream) {
            stream.getTracks().forEach((track) => track.stop());
            setStream(null);
        }

        // Stop Face Mesh
        faceMeshService.stopTracking();

        window.removeEventListener('mousemove', handleMouseMove);
        setIsTracking(false);
        setGazePoint(null);
    };

    const handleToggle = () => {
        onToggle(!isEnabled);
    };

    return (
        <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
                <button
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${isEnabled
                        ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/20'
                        : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
                        }`}
                    onClick={handleToggle}
                    aria-label={isEnabled ? 'Disable gaze tracking' : 'Enable gaze tracking'}
                >
                    <span className="text-xl" aria-hidden="true">👁️</span>
                    <span className="text-sm">
                        {isEnabled ? 'Gaze Mode ON' : 'Gaze Mode OFF'}
                    </span>
                </button>

                {isEnabled && (
                    <div className={`text-xs px-3 py-1 rounded-full flex items-center gap-2 border ${demoMode
                        ? 'text-purple-300 bg-purple-500/10 border-purple-500/20'
                        : 'text-green-300 bg-green-500/10 border-green-500/20'
                        }`} role="alert">
                        {demoMode ? (
                            <>
                                <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
                                Demo: Mouse Simulation
                            </>
                        ) : (
                            <>
                                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                                Azure Vision Active
                            </>
                        )}
                    </div>
                )}
            </div>

            {isEnabled && (
                <div className="relative rounded-xl overflow-hidden glass bg-black/40 border border-white/10 aspect-video shadow-inner group">
                    {/* Video Element - Hidden/Background in Demo Mode usually, but needed for FaceMesh */}
                    <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        muted
                        // In Demo Mode, we show camera for "Real-Feel", but control is Mouse.
                        // We flip it horizontally for mirror effect
                        className={`w-full h-full object-cover opacity-80 ${demoMode ? 'scale-x-[-1]' : ''}`}
                        aria-label="Gaze tracking camera feed"
                        style={{ display: isEnabled ? 'block' : 'none' }}
                    />

                    {/* Face Mesh Canvas Overlay */}
                    <canvas
                        ref={canvasRef}
                        className="absolute inset-0 w-full h-full pointer-events-none scale-x-[-1]"
                    />

                    {/* Fallback Overlay Text for Demo Mode if we want to explain controls */}
                    {demoMode && (
                        <div className="absolute bottom-4 left-0 right-0 text-center pointer-events-none">
                            <p className="text-xs text-white/50 bg-black/50 inline-block px-3 py-1 rounded-full backdrop-blur-sm">
                                <strong className="text-purple-400">Mouse Control Active</strong> • Face Mesh Visual Only
                            </p>
                        </div>
                    )}

                    {!demoMode && gazePoint && (
                        <div
                            className="absolute w-6 h-6 border-2 border-red-500 rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none z-10 shadow-[0_0_10px_rgba(239,68,68,0.5)] bg-red-500/20 transition-all duration-100 ease-linear"
                            style={{
                                left: `${gazePoint.x}px`,
                                top: `${gazePoint.y}px`,
                            }}
                            aria-hidden="true"
                        />
                    )}

                    <div className="absolute top-3 right-3 flex items-center gap-2 bg-black/60 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-mono text-white/80 border border-white/5 z-20">
                        <span className={`w-2 h-2 rounded-full ${isTracking ? 'bg-green-500 animate-pulse' : 'bg-gray-500'}`} />
                        {isTracking ? 'Tracking Active' : 'Starting...'}
                    </div>
                </div>
            )}
        </div>
    );
}

