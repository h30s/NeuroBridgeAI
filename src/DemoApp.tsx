import { useState, useEffect, useRef } from 'react';
import { ArrowLeft } from 'lucide-react';

import { SymbolBoard } from './components/SymbolBoard';
import { VoiceOutput } from './components/VoiceOutput';
import { PredictiveText } from './components/PredictiveText';
import { DemoModeToggle } from './components/DemoModeToggle';
import { Navbar, NavbarLogo } from './components/Navbar';
import { GestureControl } from './components/GestureControl';
import { GazeTracking } from './components/GazeTracking';
import { SpeechInput } from './components/SpeechInput';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { ToastContainer, useToast } from './components/Toast';
import { analyticsService } from './services/analytics';
import { azureVisionService } from './services/azureVision';
import { Button } from './components/ui/Button';
import type { Symbol, SymbolCategory, GestureDetectionResult } from './types';
import type { GazeTrackingResult } from './services/azureVision';
// import './DemoApp.css'; // Removed in favor of Tailwind

function DemoApp() {
  // Check localStorage for demo mode preference
  const [demoMode, setDemoMode] = useState(() => {
    const saved = localStorage.getItem('neurobridge-demo-mode');
    return saved === 'true';
  });

  const [selectedSymbols, setSelectedSymbols] = useState<Symbol[]>([]);
  const [currentText, setCurrentText] = useState('');
  const [gestureEnabled, setGestureEnabled] = useState(false);
  const [gazeEnabled, setGazeEnabled] = useState(false);
  const [currentCategory, setCurrentCategory] = useState<SymbolCategory | 'all'>('common');
  const [showAnalytics, setShowAnalytics] = useState(false);
  const { toasts, showToast, removeToast } = useToast();

  // Gaze tracking state
  const gazeDwellMapRef = useRef<Map<string, { startTime: number; confidence: number }>>(new Map());
  const gazeDwellTimeMs = 1500; // 1.5 seconds to select

  const categories: (SymbolCategory | 'all')[] = ['common', 'actions', 'people', 'emotions', 'places', 'food'];

  // Start analytics session on mount
  useEffect(() => {
    const inputMethod = gazeEnabled ? 'gaze' : gestureEnabled ? 'gesture' : 'touch';
    analyticsService.startSession(inputMethod);

    return () => {
      analyticsService.endSession();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update input method when gesture or gaze mode changes
  useEffect(() => {
    const inputMethod = gazeEnabled ? 'gaze' : gestureEnabled ? 'gesture' : 'touch';
    analyticsService.updateInputMethod(inputMethod);
  }, [gestureEnabled, gazeEnabled]);

  // Persist demo mode preference
  useEffect(() => {
    localStorage.setItem('neurobridge-demo-mode', String(demoMode));
  }, [demoMode]);

  const handleDemoModeToggle = (enabled: boolean) => {
    setDemoMode(enabled);
    if (enabled) {
      showToast('Demo Mode Logic Active: Arrow Keys = Gestures, Mouse = Gaze', 'success');
    }
  };



  const handleSymbolSelect = (symbol: Symbol) => {
    // Track analytics
    analyticsService.trackSymbolSelection();

    // Toggle selection for visual feedback
    const isAlreadySelected = selectedSymbols.some(s => s.id === symbol.id);

    if (isAlreadySelected) {
      setSelectedSymbols(selectedSymbols.filter(s => s.id !== symbol.id));
    } else {
      setSelectedSymbols([...selectedSymbols, symbol]);
    }

    // Add to text
    const newText = currentText.trim()
      ? `${currentText} ${symbol.label.toLowerCase()}`
      : symbol.label;
    setCurrentText(newText);
  };

  const handleSelectPrediction = (prediction: string) => {
    setCurrentText(prediction);
    setSelectedSymbols([]); // Clear symbol selections
  };

  const handleClear = () => {
    setCurrentText('');
    setSelectedSymbols([]);
  };

  const handleSpeech = () => {
    // Track speech output for analytics
    if (currentText.trim()) {
      analyticsService.trackSpeechOutput(currentText);
      showToast('Message spoken successfully', 'success');
    }
  };

  const handleGestureToggle = (enabled: boolean) => {
    setGestureEnabled(enabled);
    if (enabled) {
      showToast('Gesture mode enabled', 'success');
    } else {
      showToast('Gesture mode disabled', 'info');
    }
  };

  const handleGestureDetected = (gesture: GestureDetectionResult) => {
    console.log('[DemoApp] Gesture Detected called with:', gesture);

    switch (gesture.gesture) {
      case 'swipe-right': {
        // Next category
        console.log('[DemoApp] Initial Category:', currentCategory);
        const currentIndex = categories.indexOf(currentCategory);
        const nextIndex = (currentIndex + 1) % categories.length;
        console.log('[DemoApp] Switching to Next Category:', categories[nextIndex]);
        setCurrentCategory(categories[nextIndex]);
        showToast('Gesture: Next Category ➡️', 'info');
        break;
      }

      case 'swipe-left': {
        // Previous category
        const currentIdx = categories.indexOf(currentCategory);
        const prevIndex = currentIdx === 0 ? categories.length - 1 : currentIdx - 1;
        console.log('[DemoApp] Switching to Previous Category:', categories[prevIndex]);
        setCurrentCategory(categories[prevIndex]);
        showToast('Gesture: Previous Category ⬅️', 'info');
        break;
      }

      case 'shake':
        // Clear text (open palm)
        console.log('[DemoApp] Clearing text via gesture');
        handleClear();
        showToast('Gesture: Text Cleared ✋', 'success');
        break;

      case 'point':
        console.log('[DemoApp] Point gesture detected (No Action)');
        break;

      default:
        console.log('[DemoApp] Unknown gesture:', gesture.gesture);
    }
  };

  const handleGazeToggle = (enabled: boolean) => {
    setGazeEnabled(enabled);

    // Disable gesture mode when gaze is enabled (avoid conflicts)
    if (enabled && gestureEnabled) {
      setGestureEnabled(false);
      showToast('Switched to gaze mode', 'info');
    }

    if (enabled) {
      showToast('Gaze tracking enabled - Look at symbols to select', 'success');
    } else {
      showToast('Gaze tracking disabled', 'info');
      gazeDwellMapRef.current.clear();
    }
  };

  const handleGazeDetected = (result: GazeTrackingResult) => {
    if (!result.isLookingAtScreen || !gazeEnabled) {
      gazeDwellMapRef.current.clear();
      return;
    }

    // Get all symbol buttons
    const symbolButtons = document.querySelectorAll('.symbol-button');
    let foundMatch = false;

    symbolButtons.forEach((buttonEl) => {
      const symbolId = buttonEl.getAttribute('data-symbol-id');
      if (!symbolId) return;

      const lookingAt = azureVisionService.isLookingAtElement(
        result.gazePoint,
        buttonEl as HTMLElement
      );

      if (lookingAt.isLooking && lookingAt.confidence > 0.6) {
        foundMatch = true;
        const dwellData = gazeDwellMapRef.current.get(symbolId);
        const now = Date.now();

        if (!dwellData) {
          // Start dwell timer
          gazeDwellMapRef.current.set(symbolId, {
            startTime: now,
            confidence: lookingAt.confidence,
          });
          // Add visual feedback class
          buttonEl.classList.add('gaze-focused');
        } else {
          // Check if dwell time reached
          const elapsed = now - dwellData.startTime;
          if (elapsed >= gazeDwellTimeMs) {
            // Select the symbol!
            const symbolData = buttonEl.getAttribute('data-symbol-data');
            if (symbolData) {
              try {
                const symbol: Symbol = JSON.parse(symbolData);
                handleSymbolSelect(symbol);
                showToast(`Selected: ${symbol.label}`, 'success');
                gazeDwellMapRef.current.clear();
                // Remove all gaze feedback
                document.querySelectorAll('.gaze-focused').forEach(el => {
                  el.classList.remove('gaze-focused');
                });
              } catch (e) {
                console.error('Failed to parse symbol data:', e);
              }
            }
          }
        }
      } else {
        // Not looking at this button anymore
        if (gazeDwellMapRef.current.has(symbolId)) {
          gazeDwellMapRef.current.delete(symbolId);
          buttonEl.classList.remove('gaze-focused');
        }
      }
    });

    // Clear dwell data for symbols no longer being looked at
    if (!foundMatch) {
      gazeDwellMapRef.current.clear();
      document.querySelectorAll('.gaze-focused').forEach(el => {
        el.classList.remove('gaze-focused');
      });
    }
  };

  const handleSpeechRecognized = (text: string) => {
    const newText = currentText.trim() ? `${currentText} ${text}` : text;
    setCurrentText(newText);
    showToast(`Speech recognized: "${text}"`, 'success');
  };

  // Demo Mode Keyboard Shortcuts (Defined here to access handlers)
  useEffect(() => {
    if (!demoMode) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Skip if typing in an input
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      // Gestures
      if (gestureEnabled) {
        if (e.key === 'ArrowRight') {
          handleGestureDetected({ gesture: 'swipe-right', confidence: 0.99, timestamp: Date.now() });
          showToast('Simulated: Swipe Right', 'info');
          return;
        }
        if (e.key === 'ArrowLeft') {
          handleGestureDetected({ gesture: 'swipe-left', confidence: 0.99, timestamp: Date.now() });
          showToast('Simulated: Swipe Left', 'info');
          return;
        }
      }

      // Voice Controls
      if (e.key === 'Enter') {
        e.preventDefault();
        handleSpeech();
        return;
      }

      if (e.key === 'Delete' || e.key === 'Backspace') {
        handleClear();
        return;
      }

      // Simulated Speech Input
      if (e.key.toLowerCase() === 's' && e.altKey) {
        // Alt+S to simulate incoming speech
        handleSpeechRecognized("Hello world");
        return;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    demoMode,
    gestureEnabled,
    handleGestureDetected,
    handleSpeech,
    handleClear,
    handleSpeechRecognized
  ]);

  return (
    <div className="min-h-screen bg-background text-white selection:bg-primary/30 flex flex-col relative overflow-hidden">
      {/* Ambient Background Blobs */}
      {/* Ambient Background Blobs - Enhanced */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[20%] w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] animate-blob opacity-30 mix-blend-screen" />
        <div className="absolute top-[20%] right-[10%] w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[120px] animate-blob animation-delay-2000 opacity-30 mix-blend-screen" />
        <div className="absolute bottom-[-10%] left-[30%] w-[700px] h-[700px] bg-blue-600/10 rounded-full blur-[140px] animate-blob animation-delay-4000 opacity-20 mix-blend-screen" />
      </div>

      {/* Skip to Content Link for Accessibility */}
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-4 focus:bg-primary focus:text-white">
        Skip to main content
      </a>

      {/* Floating Pill Navbar */}
      <Navbar>
        <div className="flex items-center gap-4">
          <a href="/" className="hover:bg-white/10 p-2 rounded-full transition-colors -ml-2">
            <ArrowLeft className="w-5 h-5 text-gray-400 hover:text-white" />
          </a>
          <NavbarLogo />
        </div>

        <div className="flex items-center gap-4">
          {/* Status Indicators */}
          <div className="hidden md:flex items-center gap-2 text-xs font-medium">
            {demoMode && (
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                Demo Mode
              </span>
            )}
          </div>

          <Button
            variant="white"
            size="sm"
            onClick={() => setShowAnalytics(true)}
            className="hidden sm:flex rounded-full px-6 font-bold text-black"
          >
            Analytics
          </Button>
        </div>
      </Navbar>

      {/* Main Content */}
      <main id="main-content" className="flex-1 pt-24 pb-20 container mx-auto px-4 max-w-7xl relative z-10">
        <div className="grid gap-8">
          {/* Top Bar: Controls & Status */}
          {/* Top Bar: Controls & Status - Glass Panel */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 glass-panel p-4 rounded-2xl">
            <DemoModeToggle isEnabled={demoMode} onToggle={handleDemoModeToggle} />

            <div className="flex items-center gap-3">
              {gazeEnabled && (
                <span className="flex items-center gap-2 bg-blue-500/10 text-blue-300 px-3 py-1.5 rounded-full text-xs font-medium border border-blue-500/20 shadow-sm shadow-blue-500/5 backdrop-blur-md">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                  </span>
                  Gaze Tracking
                </span>
              )}
              {gestureEnabled && (
                <span className="flex items-center gap-2 bg-purple-500/10 text-purple-300 px-3 py-1.5 rounded-full text-xs font-medium border border-purple-500/20 shadow-sm shadow-purple-500/5 backdrop-blur-md">
                  <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
                  Gesture Control
                </span>
              )}
            </div>
          </div>

          {/* Input & Output Area */}
          <div className="grid lg:grid-cols-[1fr_320px] gap-6">
            <div className="space-y-6">
              {/* Voice Output Section - Enhanced */}
              {/* Voice Output Section - Enhanced */}
              <section aria-label="Voice output and controls" className="glass-panel rounded-2xl p-1 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                <div className="bg-black/20 backdrop-blur-sm rounded-xl p-6 h-full relative z-10">
                  <VoiceOutput
                    currentText={currentText}
                    onClear={handleClear}
                    demoMode={demoMode}
                    onSpeak={handleSpeech}
                  />
                </div>
              </section>

              <PredictiveText
                currentText={currentText}
                onSelectPrediction={handleSelectPrediction}
                demoMode={demoMode}
              />
            </div>

            {/* Side Panel - Enhanced */}
            <div className="space-y-4">
              <div className="glass-panel rounded-2xl p-6 relative">
                <h3 className="text-xs font-bold text-gray-400 mb-6 uppercase tracking-widest flex items-center gap-2">
                  <div className="w-1 h-3 bg-gradient-to-b from-primary to-purple-500 rounded-full" />
                  Input Methods
                </h3>
                <div className="space-y-5">
                  <GestureControl
                    onGestureDetected={handleGestureDetected}
                    isEnabled={gestureEnabled}
                    onToggle={handleGestureToggle}
                    demoMode={demoMode}
                  />
                  <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                  <GazeTracking
                    isEnabled={gazeEnabled}
                    onToggle={handleGazeToggle}
                    onGazeDetected={handleGazeDetected}
                    demoMode={demoMode}
                  />
                  <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                  <SpeechInput
                    onTextRecognized={handleSpeechRecognized}
                    demoMode={demoMode}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Symbol Board */}
          <section aria-label="Symbol selection board" className="min-h-[400px]">
            <SymbolBoard
              onSymbolSelect={handleSymbolSelect}
              selectedSymbols={selectedSymbols}
              currentCategory={currentCategory}
              onCategoryChange={setCurrentCategory}
            />
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 border-t border-white/5 mt-auto">
        <div className="container mx-auto px-4 text-center text-sm text-gray-500">
          <p>Built with Azure AI • Microsoft Imagine Cup 2026</p>
        </div>
      </footer>

      {/* Analytics Dashboard Modal */}
      <AnalyticsDashboard
        isOpen={showAnalytics}
        onClose={() => setShowAnalytics(false)}
      />

      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  );
}

export default DemoApp;

