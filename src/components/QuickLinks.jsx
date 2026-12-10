import React from "react";
import { NavLink } from "react-router-dom";

const QuickLinks = ({ link, emoji, title, desc }) => (
  <NavLink to={`/${link}`} className="quick-card">
    <span aria-hidden="true">{emoji}</span>
    <div>
      <strong>{title}</strong>
      <p>{desc}</p>
    </div>
  </NavLink>
);

export default QuickLinks;
