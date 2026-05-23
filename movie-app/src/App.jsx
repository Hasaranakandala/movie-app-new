

import './App.css';
import Navbar from "./components/navbar/Navbar";
import fire from "./assets/fire.png"
import star from "./assets/star.jpg"
import party from "./assets/party.jpg"
import MovieList from './components/MovieList/MovieList';


function App(){

  return(<div className="app">
<Navbar/>
<MovieList type="popular" title="popular" emoji={fire}/>
<MovieList type="top_rated" title="top rated" emoji={star}/>

<MovieList type="upcoming" title="upcoming" emoji={party}/>
 


  
  <main> Main content</main>
  
  
  </div>)



}

export default App;
