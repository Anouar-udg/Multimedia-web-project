import React from 'react';

const ActivityCard = ({ activity, onAdd }) => {
    return (
        <div className="activity-card">
            <img src={activity.image} alt={activity.title} className="activity-image" />
            <div className="activity-details">
                <h3>{activity.title}</h3>
                <p>{activity.description}</p>
                <div className="activity-footer">
                    <span className="price">{activity.price === 0 ? 'Free' : `€${activity.price}`}</span>
                    <button onClick={() => onAdd(activity)} className="add-btn">
                        Add
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ActivityCard;
