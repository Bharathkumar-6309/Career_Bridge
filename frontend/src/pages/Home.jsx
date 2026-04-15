import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Target, Rocket } from 'lucide-react';

const Home = () => {
  return (
    <div className="animate-fade-in">
      <header className="text-center" style={{ padding: '4rem 0', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', fontWeight: '700' }}>
          Unlock Your <span className="text-gradient">Career Potential</span>
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto 2rem' }}>
          Personalized roadmaps, skill gap analysis, and job recommendations to help you land your dream tech role.
        </p>
        <Link to="/roles" className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
          Explore Roles <ArrowRight size={20} style={{ marginLeft: '0.5rem' }} />
        </Link>
      </header>

      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
          <Compass size={40} color="var(--primary)" style={{ marginBottom: '1rem' }} />
          <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Guided Roadmaps</h3>
          <p style={{ color: 'var(--text-muted)' }}>Follow structured, step-by-step paths designed by industry experts.</p>
        </div>
        <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
          <Target size={40} color="var(--primary)" style={{ marginBottom: '1rem' }} />
          <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Skill Gap Analysis</h3>
          <p style={{ color: 'var(--text-muted)' }}>Identify missing skills and get personalized course recommendations.</p>
        </div>
        <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
          <Rocket size={40} color="var(--primary)" style={{ marginBottom: '1rem' }} />
          <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Direct Job Apply</h3>
          <p style={{ color: 'var(--text-muted)' }}>Apply to aggregated top industry jobs matching your profile.</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
