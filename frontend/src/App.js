import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Header from './components/Header/Header';
import Home from './pages/Home/Home';
import Filter from './pages/Filter/Filter';
import Details from './pages/Details/Details';
import './App.css';

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="App">
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/filter" element={<Filter />} />
            <Route path="/restaurant/:id" element={<Details />} />
          </Routes>
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;
