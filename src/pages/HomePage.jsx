import HeroShowcase from '../components/HeroShowcase.jsx';
import GameCatalog from '../components/GameCatalog.jsx';
import MirrorChecker from '../components/MirrorChecker.jsx';

export default function HomePage({ user, searchQuery, onOpenAuth }) {
  function scrollToSection(id) {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <main className="pb-12">
      <HeroShowcase user={user} onOpenAuth={onOpenAuth} onScrollTo={scrollToSection} />
      <GameCatalog externalQuery={searchQuery} user={user} onOpenAuth={onOpenAuth} />
      <MirrorChecker />
    </main>
  );
}
