import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './app.css';
import Navigation from './components/Navigation';
import Login from './components/Login';
import Home from './components/Home';
import Dashboard from './components/Dashboard';
import Signup from './components/Signup';
import Setting from './components/Setting';

function App(){
    return(
        <div className='app-container'>
        <BrowserRouter>
        <Navigation/>
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/Login" element={<Login/>}/>
            <Route path="/Signup" element={<Signup/>}/>
            <Route path="/Dashboard" element={<Dashboard/>}/>
            <Route path="/Setting" element={<Setting/>}/>
        </Routes>
        </BrowserRouter>
        </div>
    
        
    );
}
export default App;