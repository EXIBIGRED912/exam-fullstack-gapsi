import React from "react";
import "./welcome.css";

export default function Welcome({ onContinue }) {
  return (
    <div className="wel-wrap">
      <div className="wel-card">
        <div className="wel-card__header">
          <span className="wel-card__title">e-Commerce Gapsi</span>
          <button className="wel-kebab" aria-label="menu">⋮</button>
        </div>

        <div className="wel-card__body">
          <img src="/assets/logo.png" className="wel-logo" alt="Gapsi" />
          <p className="wel-subtitle">Bienvenido Candidato 01</p>
          <button className="wel-cta" onClick={onContinue}>Continuar</button>
          <div className="wel-progress" />
        </div>

        <div className="wel-card__footer">
          <small>versión <b>0.0.1</b></small>
        </div>
      </div>
    </div>
  );
}
