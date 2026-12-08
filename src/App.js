import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Home from './pages/Home';
import OAuthRedirect from './pages/OAuthRedirect';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path='/' element={<Login />} 
        />

        <Route
          path='/signup' element={<Signup />} 
        />

        <Route
          path='/home' element={<Home />} 
        />

        <Route
          path='/oauth2/redirect' element={<OAuthRedirect />} 
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
