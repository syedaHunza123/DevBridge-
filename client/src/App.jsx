import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Marketplace from './pages/Marketplace';
import ApiDetails from './pages/ApiDetails';
import CollaborationHub from './pages/CollaborationHub';
import TestConnection from './pages/TestConnection';
import About from './pages/About';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Terms from './pages/Terms';
import Careers from './pages/Careers';
import Blog from './pages/Blog';
import CookiePolicy from './pages/CookiePolicy';

function App() {
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <div className="flex-grow">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/marketplace" element={<Marketplace />} />
                    <Route path="/api-details/:id" element={<ApiDetails />} />
                    <Route path="/collaborations" element={<CollaborationHub />} />
                    <Route path="/test" element={<TestConnection />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/privacy" element={<PrivacyPolicy />} />
                    <Route path="/terms" element={<Terms />} />
                    <Route path="/careers" element={<Careers />} />
                    <Route path="/blog" element={<Blog />} />
                    <Route path="/cookies" element={<CookiePolicy />} />
                </Routes>
            </div>
            <Footer />
        </div>
    );
}

export default App;
