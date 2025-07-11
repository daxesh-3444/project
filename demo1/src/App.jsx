import './App.css';
import Usercard from './components/Usercard';
import lovepic from './assets/lovepic.jpg'
import maharana from './assets/maharana.jpg'
import prithviraj from './assets/prithviraj.jpg'


function App() {
  return (
    <div className='container' >
      <Usercard name="Daxesh" desc="desc" image={lovepic} style={{"border-radius":"16.66px"}} />
      <Usercard name="maharana " desc="desc2" image={maharana} style={{"border-radius":"33.32px"}} />
      <Usercard name="prithviraj" desc="desc3" image={prithviraj} style={{"border-radius":"49.98px"}} />

        <h1 className="text-[50px] font-bold underline text-green-700 animate-bounce ">
      Hello world!
    </h1>
    </div>  );
}

export default App;
