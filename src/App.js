import React from 'react';

import './App.css';

import { UseState } from './UseState.js';
import { ClassState } from './ClassState.js';
import { UseReducer } from './useReducer.js';

function App() {
  return (
    <div className="App">
      <UseState name='UseState' />
      <UseReducer name='Use Reducer' />
    </div>
  );
}

export default App;
