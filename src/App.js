import React from 'react';
import { SpeedInsights } from '@vercel/speed-insights/react';

function App() {
  return (
    <div style={{ textAlign: 'center' }}>
      <header>
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a href="https://reactjs.org" target="_blank" rel="noopener noreferrer">
          Learn React
        </a>
      </header>
      <SpeedInsights />
    </div>
  );
}

export default App;
