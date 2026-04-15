import { useState, useEffect } from 'react';
import { Code, Server, Database, PenTool, TrendingUp, MonitorPlay } from 'lucide-react';

const mockRoles = [
  { _id: '1', name: 'Frontend Developer', category: 'tech', description: 'Build user interfaces with HTML, CSS, JavaScript, and React.', icon: <MonitorPlay size={32} /> },
  { _id: '2', name: 'Backend Developer', category: 'tech', description: 'Create scalable APIs, manage databases, and handle server logic.', icon: <Server size={32} /> },
  { _id: '3', name: 'Data Scientist', category: 'tech', description: 'Analyze data, build predictive models, and leverage machine learning.', icon: <Database size={32} /> },
  { _id: '4', name: 'Product Manager', category: 'non-tech', description: 'Lead product strategy, define roadmaps, and bridge tech and business.', icon: <TrendingUp size={32} /> },
  { _id: '5', name: 'UX/UI Designer', category: 'non-tech', description: 'Design intuitive, beautiful user experiences and interfaces.', icon: <PenTool size={32} /> }
];

const Roles = () => {
  const [roles, setRoles] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    // TODO: fetch from backend
    setRoles(mockRoles);
  }, []);

  const filteredRoles = filter === 'all' ? roles : roles.filter(r => r.category === filter);

  return (
    <div className="animate-fade-in mb-8">
      <div className="flex justify-between items-center mb-8">
        <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>Career <span className="text-gradient">Roles</span></h1>
        <div className="flex gap-4">
          <button 
            className={`btn ${filter === 'all' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setFilter('all')}
          >All</button>
          <button 
            className={`btn ${filter === 'tech' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setFilter('tech')}
          >Tech</button>
          <button 
            className={`btn ${filter === 'non-tech' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setFilter('non-tech')}
          >Non-Tech</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
        {filteredRoles.map((role) => (
          <div key={role._id} className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ background: 'rgba(79, 70, 229, 0.2)', padding: '1rem', borderRadius: '50%', width: 'fit-content', color: 'var(--primary)' }}>
              {role.icon || <Code size={32} />}
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '600' }}>{role.name}</h3>
            <p style={{ color: 'var(--text-muted)', flex: 1, lineHeight: '1.5' }}>{role.description}</p>
            <div className="mt-4">
              <button className="btn btn-outline" style={{ width: '100%' }}>View Roadmap</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Roles;
