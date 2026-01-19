import React, { useState } from 'react';
import curriculumData from './data/curriculum.json';
import { useProgress } from './hooks/useProgress';
import TaskCard from './components/TaskCard';
import './styles/index.css';

function App() {
  const { toggleTopic, isTopicCompleted, calculateTotalProgress } = useProgress(curriculumData);
  const [expandedWeek, setExpandedWeek] = useState(1);

  const progress = calculateTotalProgress();

  return (
    <div className="container" style={{ paddingBottom: '4rem' }}>
      <header style={{ padding: '2rem 0', textAlign: 'center' }}>
        <h1 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>
          Data Analyst Roadmap
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          Your daily path to mastery in Python, SQL, Excel, and Aptitude.
        </p>
      </header>

      {/* Progress Bar */}
      <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
          <span style={{ fontWeight: '600' }}>Total Progress</span>
          <span className="text-gradient" style={{ fontWeight: '700' }}>{progress}%</span>
        </div>
        <div style={{ width: '100%', height: '10px', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
          <div style={{
            width: `${progress}%`,
            height: '100%',
            background: 'var(--accent-gradient)',
            transition: 'width 0.5s ease'
          }}></div>
        </div>
      </div>

      <div style={{ display: 'grid', gap: '2rem' }}>
        {curriculumData.months.map(month => (
          <div key={month.id}>
            <h2 style={{ marginBottom: '1rem', borderBottom: '1px solid var(--bg-secondary)', paddingBottom: '0.5rem' }}>
              {month.title}
            </h2>

            <div style={{ display: 'grid', gap: '1.5rem' }}>
              {month.weeks.length > 0 ? (
                month.weeks.map(week => (
                  <div key={week.id} className="glass-panel" style={{ padding: '1.5rem' }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        cursor: 'pointer',
                        marginBottom: expandedWeek === week.id ? '1rem' : '0'
                      }}
                      onClick={() => setExpandedWeek(expandedWeek === week.id ? null : week.id)}
                    >
                      <h3 style={{ fontSize: '1.25rem' }}>{week.title}</h3>
                      <span style={{ color: 'var(--text-accent)' }}>{expandedWeek === week.id ? 'Collapse' : 'Expand'}</span>
                    </div>

                    {expandedWeek === week.id && (
                      <div style={{ display: 'grid', gap: '1.5rem', marginTop: '1rem' }}>
                        {week.days.map(day => (
                          <div key={day.day}>
                            <h4 style={{
                              color: 'var(--secondary)',
                              textTransform: 'uppercase',
                              fontSize: '0.75rem',
                              letterSpacing: '0.05em',
                              marginBottom: '0.5rem'
                            }}>
                              Day {day.day}
                            </h4>
                            {day.topics.map((topic, index) => (
                              <TaskCard
                                key={index}
                                topic={topic}
                                isCompleted={isTopicCompleted(day.day, index)}
                                onToggle={() => toggleTopic(day.day, index)}
                              />
                            ))}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                  Content coming soon...
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
