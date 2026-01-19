import React from 'react';
import { FaCheckCircle, FaRegCircle } from 'react-icons/fa';
import '../styles/index.css';

const TaskCard = ({ topic, isCompleted, onToggle }) => {
    return (
        <div
            className={`glass-panel`}
            style={{
                padding: '1rem',
                marginBottom: '0.75rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                border: isCompleted ? '1px solid var(--text-success)' : 'var(--glass-border)',
                background: isCompleted ? 'rgba(74, 222, 128, 0.1)' : 'var(--bg-card)'
            }}
            onClick={onToggle}
        >
            <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{
                    color: 'var(--text-accent)',
                    fontSize: '0.875rem',
                    fontWeight: '600',
                    marginBottom: '0.25rem'
                }}>
                    {topic.subject}
                </span>
                <span style={{
                    color: isCompleted ? 'var(--text-secondary)' : 'var(--text-primary)',
                    textDecoration: isCompleted ? 'line-through' : 'none'
                }}>
                    {topic.concept}
                </span>
            </div>

            <div style={{ fontSize: '1.5rem', color: isCompleted ? 'var(--text-success)' : 'var(--secondary)' }}>
                {isCompleted ? <FaCheckCircle /> : <FaRegCircle />}
            </div>
        </div>
    );
};

export default TaskCard;
