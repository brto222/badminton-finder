import FeatureCard from '../components/FeatureCard/FeatureCard';

export default function HomePage() {
    return (
        // Homepage content goes here
        <>        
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