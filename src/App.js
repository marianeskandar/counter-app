import React, { useState, useEffect } from 'react';
import NavBar from './components/navbar';
import Counters from './components/counters';
import './App.css';

function App() {
  const [counters, setCounters] = useState([
    { id:1 , value:0 },
    { id:2 , value:0 },
    { id:3 , value:0 }
  ]);


  useEffect(() => {
    console.log("App - Mounted");
    //
  }, []); // empty dependency => runs once

  const handleIncrement = counter => {
    const newCounters = [...counters];
    const index = newCounters.indexOf(counter);
    newCounters[index] = { ...counter };
    newCounters[index].value++;
    setCounters(newCounters);
  };

  const handleDelete = counterId => {
    setCounters(counters.filter(c => c.id !== counterId));
  };

  const handleReset = () => {
    const resetCounters = counters.map(c => {
      return { ...c, value: 0 };
    });
    setCounters(resetCounters);
  };

  return (
    <React.Fragment>
      <NavBar totalCounters={counters.filter(c => c.value > 0).length} />
      <main className="container">
        <Counters
          counters={counters}
          onReset={handleReset}
          onIncrement={handleIncrement}
          onDelete={handleDelete}
        />
      </main>
    </React.Fragment>
  );
}

export default App;
