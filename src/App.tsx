import { Routes, Route } from 'react-router-dom';
import Navigation from './components/sections/Navigation';
import Footer from './components/sections/Footer';

// Pages
import HomePage from './pages/HomePage';
import PostsPage from './pages/PostsPage';
import CursosPage from './pages/CursosPage';
import NoticiasPage from './pages/NoticiasPage';
import PublicacionesPage from './pages/PublicacionesPage';
import ContactoPage from './pages/ContactoPage';
import HerramientasPage from './pages/HerramientasPage';
import PostDetailPage from './pages/PostDetailPage';
import CursoDetailPage from './pages/CursoDetailPage';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navigation />
      
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/posts" element={<PostsPage />} />
          <Route path="/posts/:id" element={<PostDetailPage />} />
          <Route path="/cursos" element={<CursosPage />} />
          <Route path="/cursos/:id" element={<CursoDetailPage />} />
          <Route path="/noticias" element={<NoticiasPage />} />
          <Route path="/publicaciones" element={<PublicacionesPage />} />
          <Route path="/contacto" element={<ContactoPage />} />
          <Route path="/herramientas" element={<HerramientasPage />} />
        </Routes>
      </main>
      
      <Footer />
    </div>
  );
}

export default App;