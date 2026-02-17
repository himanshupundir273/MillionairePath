import './App.css'
import { Route, Routes } from 'react-router-dom';
import Home from './Pages/Home';
import LoginPage from './Pages/LoginPage';
import RegistrationPage from './Pages/RegistrationPage';

const App = () => {
  return (
    <div className=' w-[100vw]  '>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/login' element={<LoginPage/>}/>
        <Route path='/registration' element={<RegistrationPage/>}/>
      </Routes>
    </div>
  );
};

export default App;