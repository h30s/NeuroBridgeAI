import { Hands, type Results } from '@mediapipe/hands';
import { Camera } from '@mediapipe/camera_utils';
import type { GestureDetectionResult } from '../types';

export type GestureCallback = (gesture: GestureDetectionResult) => void;

class GestureDetectionService {
    private hands: Hands | null = null;
    private camera: Camera | null = null;
    private videoElement: HTMLVideoElement | null = null;
    private onGestureCallback: GestureCallback | null = null;
    private isInitialized = false;
    private lastGestureTime = 0;
    private gestureDebounceMs = 500; // Prevent rapid-fire gestures

    /**
     * Initialize MediaPipe Hands
     */
    async initialize(videoElement: HTMLVideoElement): Promise<boolean> {
        try {
            this.videoElement = videoElement;

            // Initialize MediaPipe Hands
            this.hands = new Hands({
                locateFile: (file) => {
                    return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;
                },
            });

            this.hands.setOptions({
                maxNumHands: 1,
                modelComplexity: 1,
                minDetectionConfidence: 0.7,
                minTrackingConfidence: 0.5,
            });

            this.hands.onResults((results) => this.onResults(results));

            this.isInitialized = true;
            console.log('✓ Gesture detection initialized');
            return true;
        } catch (error) {
            console.error('Failed to initialize gesture detection:', error);
            return false;
        }
    }

    /**
     * Start gesture tracking with webcam
     */
    async startTracking(onGesture: GestureCallback): Promise<boolean> {
        if (!this.isInitialized || !this.hands || !this.videoElement) {
            console.error('Gesture detection not initialized');
            return false;
        }

        this.onGestureCallback = onGesture;

        try {
            // Request camera access
            const stream = await navigator.mediaDevices.getUserMedia({
                video: { width: 640, height: 480 },
            });

            this.videoElement.srcObject = stream;

            // Initialize camera
            this.camera = new Camera(this.videoElement, {
                onFrame: async () => {
                    if (this.hands && this.videoElement) {
                        await this.hands.send({ image: this.videoElement });
                    }
                },
                width: 640,
                height: 480,
            });

            await this.camera.start();
            console.log('✓ Gesture tracking started');
            return true;
        } catch (error) {
            console.error('Failed to start gesture tracking:', error);
            return false;
        }
    }

    /**
     * Stop gesture tracking
     */
    stopTracking(): void {
        if (this.camera) {
            this.camera.stop();
        }

        // Stop video stream
        if (this.videoElement?.srcObject) {
            const stream = this.videoElement.srcObject as MediaStream;
            stream.getTracks().forEach(track => track.stop());
            this.videoElement.srcObject = null;
        }

        this.onGestureCallback = null;
        console.log('✓ Gesture tracking stopped');
    }

    /**
     * Process MediaPipe results and detect gestures
     */
    private onResults(results: Results): void {
        if (!results.multiHandLandmarks || results.multiHandLandmarks.length === 0) {
            return;
        }

        const landmarks = results.multiHandLandmarks[0];
        const gesture = this.detectGesture(landmarks);

        // Debounce gestures
        const now = Date.now();
        if (gesture.gesture !== 'none' && now - this.lastGestureTime > this.gestureDebounceMs) {
            this.lastGestureTime = now;

            if (this.onGestureCallback) {
                this.onGestureCallback(gesture);
            }
        }
    }

    private lastWristX: number | null = null;
    private lastWristTime: number = 0;

    /**
     * Detect gesture from hand landmarks
     */
    private detectGesture(landmarks: any[]): GestureDetectionResult {
        const now = Date.now();
        const wrist = landmarks[0];

        // --- 1. DYNAMIC GESTURES (Swipes) ---
        // Calculate velocity if we have history
        let swipeDetected = 'none';

        if (this.lastWristX !== null) {
            const deltaX = wrist.x - this.lastWristX;
            const deltaTime = now - this.lastWristTime;

            // Velocity Threshold: Lowered to 0.02 to catch normal speed swipes
            // Frame time is usually ~16-33ms. 
            // 0.02 per frame @ 30fps = ~60% of screen width per second.
            if (deltaTime < 200) {
                if (deltaX < -0.02) {
                    swipeDetected = 'swipe-left'; // Moving Left
                } else if (deltaX > 0.02) {
                    swipeDetected = 'swipe-right'; // Moving Right
                }
            }
        }

        // Update state tracking
        this.lastWristX = wrist.x;
        this.lastWristTime = now;

        if (swipeDetected !== 'none') {
            return { gesture: swipeDetected as any, confidence: 0.9 };
        }

        // --- 2. STATIC POSES (Point & Palm) ---
        // Fingers: 0(Wrist) -> 1-4(Thumb) -> 5-8(Index) -> 9-12(Middle) -> 13-16(Ring) -> 17-20(Pinky)
        // Tips: 8, 12, 16, 20. PIPs (Knuckles): 6, 10, 14, 18.

        const indexTip = landmarks[8];
        const indexPIP = landmarks[6];
        const middleTip = landmarks[12];
        const middlePIP = landmarks[10];
        const ringTip = landmarks[16];
        const ringPIP = landmarks[14];
        const pinkyTip = landmarks[20];
        const pinkyPIP = landmarks[18];

        // Check which fingers are open (Tip is above PIP in Y-axis - remember Y increases downwards)
        const isIndexOpen = indexTip.y < indexPIP.y;
        const isMiddleOpen = middleTip.y < middlePIP.y;
        const isRingOpen = ringTip.y < ringPIP.y;
        const isPinkyOpen = pinkyTip.y < pinkyPIP.y;

        // Detect Point: Only Index is open
        if (isIndexOpen && !isMiddleOpen && !isRingOpen && !isPinkyOpen) {
            return { gesture: 'point', confidence: 0.9 };
        }

        // Detect Open Palm (Shake/Clear): All 4 main fingers are open
        // (Thumb verification omitted for robustness, 4 fingers is distinct enough)
        if (isIndexOpen && isMiddleOpen && isRingOpen && isPinkyOpen) {
            return { gesture: 'shake', confidence: 0.9 };
        }

        return { gesture: 'none', confidence: 0 };
    }

    /**
     * Get landmark coordinates (for visualization)
     */
    getLandmarks(): any[] | null {
        return null; // Can implement later for visual feedback
    }

    /**
     * Check if service is ready
     */
    isReady(): boolean {
        return this.isInitialized;
    }

    /**
     * Cleanup
     */
    dispose(): void {
        this.stopTracking();

        if (this.hands) {
            this.hands.close();
            this.hands = null;
        }

        this.isInitialized = false;
    }
}

export const gestureDetectionService = new GestureDetectionService();
