import { useState, useEffect } from 'react';

const STORAGE_KEY = 'data_analyst_progress';

export function useProgress(initialCurriculum) {
    const [completedTopics, setCompletedTopics] = useState(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : {};
    });

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(completedTopics));
    }, [completedTopics]);

    const toggleTopic = (dayId, topicIndex) => {
        const key = `${dayId}-${topicIndex}`;
        setCompletedTopics(prev => ({
            ...prev,
            [key]: !prev[key]
        }));
    };

    const isTopicCompleted = (dayId, topicIndex) => {
        return !!completedTopics[`${dayId}-${topicIndex}`];
    };

    const calculateTotalProgress = () => {
        let totalTopics = 0;
        let completedCount = 0;

        initialCurriculum.months.forEach(month => {
            month.weeks.forEach(week => {
                week.days.forEach(day => {
                    day.topics.forEach((topic, index) => {
                        totalTopics++;
                        if (completedTopics[`${day.day}-${index}`]) {
                            completedCount++;
                        }
                    });
                });
            });
        });

        return totalTopics === 0 ? 0 : Math.round((completedCount / totalTopics) * 100);
    };

    return { toggleTopic, isTopicCompleted, calculateTotalProgress, completedTopics };
}
