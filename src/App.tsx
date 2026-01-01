import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LandingPage } from './components/LandingPage';
import DemoApp from './DemoApp';
import { DocViewer } from './components/DocViewer';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/demo" element={<DemoApp />} />
                <Route path="/app" element={<DemoApp />} />

                {/* Documentation Routes */}
                <Route path="/docs" element={<Navigate to="/docs/architecture" replace />} />
                <Route path="/docs/:slug" element={<DocViewer />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
