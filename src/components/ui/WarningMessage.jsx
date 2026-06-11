import React from 'react';
import './WarningMessage.css';

export default function WarningMessage({ children }) {
  return <p className="warning-message">{children}</p>;
}
