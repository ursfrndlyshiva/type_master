import React from "react";
import { NavLink } from "react-router-dom";
import "../styles.css";

const Banner = () => (
  <section className="banner-container">
    <div className="ban-top">Your Personal Typing Coach</div>
    <div className="ban-heading">
      <div className="title-1">Build speed.</div>
      <div className="title-2">Keep your accuracy.</div>
    </div>
    <p className="ban-content">
      Learn touch typing step by step, practice with focused lessons,
      and track your speed and accuracy as you improve.
    </p>
    <div className="ban-footer">
      <div className="ban-options">
        <NavLink to="/lessons" className="btn-learn">Continue Learning →</NavLink>
        <NavLink to="/tests" className="btn-test">Take Test</NavLink>
      </div>
    </div>
  </section>
);

export default Banner;
