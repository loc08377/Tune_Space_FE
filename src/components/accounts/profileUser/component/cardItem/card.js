import React from 'react';
import ListItem from './listItem';

function Card({ header, items }) {
    return (
        <div className="card">
            <div className="card-header">{header}</div>
            <ul className="list-group list-group-flush">
                {items.map((item, index) => (
                    <ListItem key={index} patch={item.patch} icon={item.icon} text={item.text} />
                ))}
            </ul>
        </div>
    );
}

export default Card;
