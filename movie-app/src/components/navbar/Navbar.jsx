
import DarkMode from "../MovieList/DarkMode";
import "./navbar.css";

import fire from "../../assets/fire.png"
import star from '../../assets/star.jpg';
import party from '../../assets/party.jpg';

const Navbar=()=>{
  return(
<nav className="navbar">
  <h1> Movie Hub</h1>
  <DarkMode/>
  <div className="navbar_links">
    <a href="#popular">popular <img className="navbar_emoji" src={fire} alt="fire image"></img></a>
    <a href="#top_rated">Top Rated<img className="navbar_emoji" src={star} alt="fire image"></img></a>
    <a href="#upcoming">Up Coming <img className="navbar_emoji" src={party} alt="fire image"></img></a>




  </div>


</nav>

  )
}

export default Navbar;
