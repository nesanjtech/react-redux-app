import { useState, lazy, Suspense } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import { Navigate, Route, Routes } from 'react-router-dom';

const Home = lazy(() => import('./pages/Home'))
const Counter = lazy(() => import('./pages/Counter'))
const Todo = lazy(() => import('./pages/Todo'))
const Members = lazy(() => import('./pages/Members'))
const Registration = lazy(() => import('./pages/Registration'))
const UserList = lazy(() => import('./pages/UserList'))

function App() {

  return (
    <>
    <Navbar />
   <Suspense fallback={<div>Loading...</div>}>
     <Routes>
      <Route path='/' element={<Home />} />
      <Route path='counter' element={<Counter />} />
      <Route path='todo' element={<Todo />} />
      <Route path='members' element={<Members />} />
      <Route path='form' element={<Registration />} />
      <Route path='users' element={<UserList />} />
      <Route path='*' element={<Navigate to={"/"} replace />} />
    </Routes>
   </Suspense>
    </>
  )
}

export default App;
