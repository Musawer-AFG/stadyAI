import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import StudyPage from './pages/StudyPage.jsx';

export default function App() {
  return (
    <div className="min-h-screen min-w-[300px] bg-slate-50 font-sans text-slate-800">
      <Header />
      <main className="mx-auto max-w-[1080px] px-4 pt-8 sm:px-6 sm:pt-12">
        <StudyPage />
        <Footer />
      </main>
    </div>
  );
}
