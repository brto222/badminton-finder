import Header from './components/Header/Header';
import HomePage from './pages/HomePage';
import './App.css';
import { Routes, Route } from 'react-router';
import BrowsePage from './pages/BrowsePage';
import QuizPage from './pages/QuizPage';
import AboutPage from './pages/AboutPage';
import NotFoundPage from './pages/NotFoundPage';


function App() {
  return (
    <>
        <Header />
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/browse" element={<BrowsePage />} />
            <Route path="/quiz" element={<QuizPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="*" element={<NotFoundPage />} />
        </Routes>   
    </>
  );
}

export default App;