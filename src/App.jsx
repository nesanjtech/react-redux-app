import { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import { Navigate, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Counter from './pages/Counter';
import Todo from './pages/Todo';
import Members from './pages/Members';
import Registration from './pages/Registration';

function App() {

  return (
    <>
    <Navbar />
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='counter' element={<Counter />} />
      <Route path='todo' element={<Todo />} />
      <Route path='members' element={<Members />} />
      <Route path='form' element={<Registration />} />
      <Route path='*' element={<Navigate to={"/"} replace />} />
    </Routes>
    </>
  )
}

export default App;
