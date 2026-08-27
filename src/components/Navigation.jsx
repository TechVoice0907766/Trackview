
import { Link } from 'react-router-dom';
import { Home, LayoutDashboard, Settings } from 'lucide-react';
import './Navigation.css';
function Navigation(){
    return(
        <nav>
            <Link to="/"> <Home size={26} color='#fff'/><span>Home</span></Link>
            <Link to="/Dashboard"> <LayoutDashboard size={26} color='#fff'/><span>Dasboard</span></Link>
            <Link to="/Setting"> <Settings size={26} color='#fff'/><span>Settings</span></Link>

        </nav>
    );
}
export default Navigation;