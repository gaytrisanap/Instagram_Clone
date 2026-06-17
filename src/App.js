import logo from './logo.svg';
import './App.css';
import LeftSide from './Component/leftSide';
import MiddleSide from './Component/middleSide';
import RightSide from './Component/rightSide';

function App() {
  return (
    <div className="App">
     <div className="leftsidehome">
      <LeftSide/>
     </div>
     <div className="middlesidehome">
    <MiddleSide/>
     </div>
     <div className="rightsidehome">
      <RightSide/>
     </div>
    </div>
  );
}

export default App;
