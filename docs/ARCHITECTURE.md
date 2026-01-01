# NeuroBridge AI - Architecture

## System Architecture

```mermaid
graph TB
    subgraph "Client Layer"
        PWA[Progressive Web App<br/>React + TypeScript + Vite]
        Camera[Webcam Input]
        Mic[Microphone Input]
        Touch[Touch/Click Input]
    end

    subgraph "Input Processing"
        MediaPipe[MediaPipe Hands<br/>Gesture Recognition]
        SymbolBoard[Symbol Board<br/>Category Navigation]
        TextInput[Text Composition]
    end

    subgraph "Azure AI Services"
        OpenAI[Azure OpenAI<br/>GPT-4<br/>Predictive Text]
        Speech[Azure AI Speech<br/>Neural TTS<br/>100+ Languages]
    end

    subgraph "Local Services"
        Analytics[Analytics Service<br/>localStorage]
        Cache[Service Worker<br/>Offline Cache]
    end

    subgraph "Output"
        Speaker[Audio Output<br/>Neural Voice]
        Display[Visual Feedback<br/>Animations]
        Export[CSV Export<br/>Analytics Data]
    end

    Camera --> MediaPipe
    Touch --> SymbolBoard
    Mic --> Speech

    MediaPipe --> TextInput
    SymbolBoard --> TextInput
    TextInput --> OpenAI
    OpenAI --> TextInput
    TextInput --> Speech
    Speech --> Speaker

    SymbolBoard --> Analytics
    Speech --> Analytics
    Analytics --> Export

    PWA --> Cache
    Cache --> PWA

    TextInput --> Display
    MediaPipe --> Display

    style OpenAI fill:#667eea,color:#fff
    style Speech fill:#764ba2,color:#fff
    style MediaPipe fill:#10b981,color:#fff
    style Analytics fill:#f59e0b,color:#fff
```

## Technology Stack

### Frontend
- **Framework**: React 19 with TypeScript
- **Build Tool**: Vite 7
- **Styling**: Vanilla CSS with CSS Variables
- **PWA**: Vite Plugin PWA + Workbox

### AI & ML Services
- **Azure OpenAI**: GPT-4 for context-aware predictions
- **Azure AI Speech**: Neural TTS (100+ languages, 400+ voices)
- **MediaPipe Hands**: Real-time gesture recognition
- **Browser APIs**: Web Speech API (fallback)

### Data & Storage
- **localStorage**: Analytics persistence (client-side)
- **IndexedDB**: Future: Custom vocabulary sync
- **Service Worker**: Offline asset caching

### Deployment
- **Hosting**: Vercel (or Azure Static Web Apps)
- **CDN**: Global edge network
- **SSL**: Auto-provisioned HTTPS

---

## Data Flow

### 1. User Input → AI Prediction
```
Symbol Selection → Phrase Composition → Azure OpenAI API
→ GPT-4 Predictions → Display Suggestions → User Selection
```

### 2. Text → Speech Output
```
Final Text → Azure Speech API → Neural TTS Synthesis
→ SSML Processing → Audio Stream → Browser Playback
```

### 3. Gesture Recognition
```
Webcam Stream → MediaPipe Hands → Landmark Detection
→ Gesture Classification → Action Mapping → UI Update
```

### 4. Analytics Tracking
```
User Actions (Symbol Select, Speech, Gesture)
→ Analytics Service → Metrics Calculation
→ localStorage → Dashboard Visualization
```

---

## Security & Privacy

### Data Protection
- **No Cloud Storage**: All user data stays on device
- **localStorage Only**: Analytics stored locally
- **No Personal Data**: No PII collected or transmitted
- **Azure API Keys**: Environment variables (never exposed)

### Privacy-First Design
- **Offline-First**: Core features work without internet
- **User Control**: Clear data anytime from analytics dashboard
- **Transparent**: Open-source code, auditable

---

## Scalability Considerations

### Current MVP (Single User)
- Client-side only architecture
- localStorage for session data
- No backend required

### Future Production (Multi-User)
```
Azure Services to Add:
├── Azure Table Storage   → User vocabulary sync
├── Azure Cosmos DB       → Analytics aggregation
├── Azure SignalR         → Real-time caregiver updates
├── Azure Functions       → Serverless API layer
└── Azure AD B2C          → User authentication
```

### Performance Targets
- **Initial Load**: <3 seconds
- **TTS Latency**: <500ms (Azure Speech)
- **Gesture Detection**: 30 FPS
- **Offline Availability**: 100% for core features

---

## Development Workflow

```
Local Dev → GitHub → Vercel Deploy
                        ↓
                   Production URL
                        ↓
                 Imagine Cup Judges
```

---

## API Dependencies

| Service | Purpose | Fallback |
|---------|---------|----------|
| Azure OpenAI | Sentence prediction | Static suggestions |
| Azure Speech | Neural TTS | Browser SpeechSynthesis |
| MediaPipe | Gesture recognition | Touch-only mode |
| Vercel | Hosting & CDN | Local build |

---

## License

MIT License - See LICENSE file for details

Built with ❤️ for Microsoft Imagine Cup 2026
