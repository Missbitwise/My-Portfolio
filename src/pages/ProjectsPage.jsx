import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Navbar from '../components/Navbar';
import Projects from '../components/Projects';
import StarCanvas from '../components/StarCanvas';

export default function ProjectsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative min-h-screen bg-transparent text-white">
      <StarCanvas />
      <Navbar />
      <main className="pt-24">
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-20">
          <Link to="/#projects" className="inline-flex items-center gap-2 text-sm font-medium text-gray-400 transition-colors hover:text-white">
            <ArrowLeft className="h-4 w-4" /> Back to Portfolio
          </Link>
        </div>
        <Projects showAll />
      </main>
    </div>
  );
}
