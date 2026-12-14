import Header from './components/Header/Header';
import './App.css';
import FeatureCard from './components/FeatureCard/FeatureCard';

function App() {
  return (
    <>
      <Header />

      <main className='featureGrid'>
        <FeatureCard
            title="Browse Rackets"
            description="Explore rackets by brand, budget, and playstyle."
            image="/browse.jpg"
            imageAlt="Badminton rackets on a court"
            href="/browse"
            />

          <FeatureCard
            title="Find My Racket"
            description="Take a quick quiz to find a racket that suits you."
            image="/quiz.jpg"
            imageAlt="Badminton player jumping to smash"
            href="/quiz"
          />

    </main>
    </>
  );
}

export default App;