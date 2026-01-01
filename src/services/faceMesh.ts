import { FaceMesh, type Results, FACEMESH_TESSELATION, FACEMESH_RIGHT_EYE, FACEMESH_RIGHT_EYEBROW, FACEMESH_LEFT_EYE, FACEMESH_LEFT_EYEBROW, FACEMESH_FACE_OVAL, FACEMESH_LIPS } from '@mediapipe/face_mesh';
import { Camera } from '@mediapipe/camera_utils';
import { drawConnectors } from '@mediapipe/drawing_utils';

class FaceMeshService {
    private faceMesh: FaceMesh | null = null;
    private camera: Camera | null = null;
    private videoElement: HTMLVideoElement | null = null;
    private canvasElement: HTMLCanvasElement | null = null;
    private isInitialized = false;

    async initialize(videoElement: HTMLVideoElement, canvasElement: HTMLCanvasElement): Promise<boolean> {
        try {
            this.videoElement = videoElement;
            this.canvasElement = canvasElement;

            this.faceMesh = new FaceMesh({
                locateFile: (file) => {
                    return `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${file}`;
                },
            });

            this.faceMesh.setOptions({
                maxNumFaces: 1,
                refineLandmarks: true,
                minDetectionConfidence: 0.5,
                minTrackingConfidence: 0.5,
            });

            this.faceMesh.onResults((results) => this.onResults(results));

            this.isInitialized = true;
            console.log('✓ Face Mesh initialized');
            return true;
        } catch (error) {
            console.error('Failed to initialize Face Mesh:', error);
            return false;
        }
    }

    async startTracking(): Promise<boolean> {
        if (!this.isInitialized || !this.faceMesh || !this.videoElement) {
            console.error('Face Mesh not initialized');
            return false;
        }

        try {
            // Ensure camera stream is set up if not already
            if (!this.videoElement.srcObject) {
                const stream = await navigator.mediaDevices.getUserMedia({
                    video: { width: 640, height: 480, facingMode: 'user' },
                });
                this.videoElement.srcObject = stream;
            }

            this.camera = new Camera(this.videoElement, {
                onFrame: async () => {
                    if (this.faceMesh && this.videoElement) {
                        await this.faceMesh.send({ image: this.videoElement });
                    }
                },
                width: 640,
                height: 480,
            });

            await this.camera.start();
            console.log('✓ Face Mesh tracking started');
            return true;
        } catch (error) {
            console.error('Failed to start Face Mesh tracking:', error);
            return false;
        }
    }

    stopTracking(): void {
        if (this.camera) {
            this.camera.stop();
        }

        // Stop video steam tracks
        if (this.videoElement?.srcObject) {
            const stream = this.videoElement.srcObject as MediaStream;
            stream.getTracks().forEach(track => track.stop());
            this.videoElement.srcObject = null;
        }

        if (this.canvasElement) {
            const ctx = this.canvasElement.getContext('2d');
            if (ctx) {
                ctx.clearRect(0, 0, this.canvasElement.width, this.canvasElement.height);
            }
        }
    }

    private onResults(results: Results): void {
        if (!this.canvasElement || !this.videoElement) return;

        const ctx = this.canvasElement.getContext('2d');
        if (!ctx) return;

        ctx.save();
        ctx.clearRect(0, 0, this.canvasElement.width, this.canvasElement.height);

        // We do NOT draw the image here because the video element is already showing it underneath
        // This makes it an overlay

        if (results.multiFaceLandmarks) {
            for (const landmarks of results.multiFaceLandmarks) {
                // Draw strict wireframe
                drawConnectors(ctx, landmarks, FACEMESH_TESSELATION, {
                    color: '#00FF0010', // Very faint green fill
                    lineWidth: 0.5,
                });

                // Draw contours (eyes, lips, face oval) brighter
                // Note: Types for FACEMESH_CONTOURS might not be directly exposed in all versions, 
                // but tesselation covers most 'sci-fi' look. 
                // Let's manually draw some key points if needed, or rely on tesselation for now.
                drawConnectors(ctx, landmarks, FACEMESH_RIGHT_EYE, { color: '#00FFFF', lineWidth: 1 });
                drawConnectors(ctx, landmarks, FACEMESH_RIGHT_EYEBROW, { color: '#00FFFF', lineWidth: 1 });
                drawConnectors(ctx, landmarks, FACEMESH_LEFT_EYE, { color: '#00FFFF', lineWidth: 1 });
                drawConnectors(ctx, landmarks, FACEMESH_LEFT_EYEBROW, { color: '#00FFFF', lineWidth: 1 });
                drawConnectors(ctx, landmarks, FACEMESH_FACE_OVAL, { color: '#E0E0E0', lineWidth: 1 });
                drawConnectors(ctx, landmarks, FACEMESH_LIPS, { color: '#E0E0E0', lineWidth: 1 });
            }
        }
        ctx.restore();
    }
}

export const faceMeshService = new FaceMeshService();
