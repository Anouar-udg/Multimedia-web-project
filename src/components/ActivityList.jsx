import React from 'react';
import ActivityCard from './ActivityCard';
import { activities } from '../data/activities';

const ActivityList = ({ onAdd }) => {
    return (
        <section className="activity-list-section">
            <h2>Plan Your Visit</h2>
            <div className="activity-grid">
                {activities.map((activity) => (
                    <ActivityCard
                        key={activity.id}
                        activity={activity}
                        onAdd={onAdd}
                    />
                ))}
            </div>
        </section>
    );
};

export default ActivityList;
