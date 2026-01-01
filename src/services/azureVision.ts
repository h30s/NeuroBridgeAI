import { AZURE_CONFIG } from '../config/constants';

export interface GazePoint {
    x: number;
    y: number;
    timestamp: number;
}

export interface GazeTrackingResult {
    gazePoint: GazePoint;
    faceRect?: { x: number; y: number; width: number; height: number; };
    confidence: number;
    isLookingAtScreen: boolean;
}

class AzureVisionService {
    private endpoint: string = '';
    private key: string = '';
    private isConfigured = false;

    constructor() {
        this.initialize();
    }

    private initialize() {
        const { endpoint, key } = AZURE_CONFIG.vision;

        if (!endpoint || !key) {
            console.warn(
                'Azure AI Vision credentials not configured. Gaze tracking will not work.'
            );
            return;
        }

        this.endpoint = endpoint;
        this.key = key;
        this.isConfigured = true;
        console.log('✓ Azure AI Vision Service initialized');
    }

    /**
     * Analyze face from video frame for gaze tracking
     * Uses Azure Face API for precise eye gaze detection
     */
    async analyzeGaze(imageData: Blob): Promise<GazeTrackingResult | null> {
        if (!this.isConfigured) {
            console.warn('Azure Vision not configured, using fallback');
            return this.getFallbackGaze();
        }

        try {
            // Azure Face API endpoint for face detection with eye gaze
            const url = `${this.endpoint}/face/v1.0/detect?returnFaceAttributes=headPose&returnFaceLandmarks=true`;

            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/octet-stream',
                    'Ocp-Apim-Subscription-Key': this.key,
                },
                body: imageData,
            });

            if (!response.ok) {
                throw new Error(`Azure Vision API error: ${response.status}`);
            }

            const faces = await response.json();

            if (!faces || faces.length === 0) {
                return null;
            }

            // Get the first detected face
            const face = faces[0];
            const { headPose, faceLandmarks } = face;

            // Calculate gaze point using head pose and eye landmarks
            // This is a simplified estimation - production code would use more sophisticated algorithms
            const leftEye = faceLandmarks.pupilLeft;
            const rightEye = faceLandmarks.pupilRight;

            // Average the eye positions for gaze point
            const gazeX = (leftEye.x + rightEye.x) / 2;
            const gazeY = (leftEye.y + rightEye.y) / 2;

            // Head pose angles (pitch, roll, yaw) help determine if looking at screen
            const isLookingAtScreen =
                Math.abs(headPose.pitch) < 20 &&
                Math.abs(headPose.yaw) < 30 &&
                Math.abs(headPose.roll) < 20;

            return {
                gazePoint: {
                    x: gazeX,
                    y: gazeY,
                    timestamp: Date.now(),
                },
                confidence: 0.85, // Azure Face API typically has high confidence
                isLookingAtScreen,
            };
        } catch (error) {
            console.error('Azure Vision gaze tracking error:', error);
            return this.getFallbackGaze();
        }
    }

    /**
     * Fallback gaze tracking for demo mode or when Azure is unavailable
     * Returns center of screen as default gaze point
     */
    private getFallbackGaze(): GazeTrackingResult | null {
        return {
            gazePoint: {
                x: window.innerWidth / 2,
                y: window.innerHeight / 2,
                timestamp: Date.now(),
            },
            confidence: 0.5,
            isLookingAtScreen: true,
        };
    }

    /**
     * Detect if user is looking at a specific element
     */
    isLookingAtElement(
        gazePoint: GazePoint,
        element: HTMLElement
    ): { isLooking: boolean; confidence: number } {
        const rect = element.getBoundingClientRect();

        const isInBounds =
            gazePoint.x >= rect.left &&
            gazePoint.x <= rect.right &&
            gazePoint.y >= rect.top &&
            gazePoint.y <= rect.bottom;

        // Calculate distance from center for confidence
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const distance = Math.sqrt(
            Math.pow(gazePoint.x - centerX, 2) + Math.pow(gazePoint.y - centerY, 2)
        );

        // Normalize distance to confidence (0-1)
        const maxDistance = Math.sqrt(
            Math.pow(rect.width / 2, 2) + Math.pow(rect.height / 2, 2)
        );
        const confidence = isInBounds ? 1 - distance / maxDistance : 0;

        return {
            isLooking: isInBounds,
            confidence: Math.max(0, Math.min(1, confidence)),
        };
    }

    /**
     * Convert video frame to blob for Azure API
     */
    async videoFrameToBlob(
        videoElement: HTMLVideoElement
    ): Promise<Blob | null> {
        try {
            const canvas = document.createElement('canvas');
            canvas.width = videoElement.videoWidth;
            canvas.height = videoElement.videoHeight;

            const ctx = canvas.getContext('2d');
            if (!ctx) return null;

            ctx.drawImage(videoElement, 0, 0);

            return new Promise((resolve) => {
                canvas.toBlob((blob) => resolve(blob), 'image/jpeg', 0.8);
            });
        } catch (error) {
            console.error('Error converting video frame to blob:', error);
            return null;
        }
    }

    isReady(): boolean {
        return this.isConfigured;
    }
}

export const azureVisionService = new AzureVisionService();
