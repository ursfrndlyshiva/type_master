import React from 'react';

const Card = ({ title, value, description }) => {
  return (
    <div className="card-container">

      <div className="card-header">
        {title}
      </div>

      <div className="card-content">
        {value}
      </div>

      <div className="card-footer">
        {description}
      </div>

    </div>
  );
};

export default Card;
