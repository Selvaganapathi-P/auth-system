import logo from './logo.svg';
import './App.css';
import Dashboard from './components/Dashboard';
import Login from './components/Login';
import Login1 from './components/Login1';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

function App() {
  return (
    <div className="App">
     
     {/* <Login/>  */}
     {/* <hr/> */}
     {/* <Login1/> */}
     {/* <Login1/>
     <Dashboard/> */}

     <BrowserRouter>
     <Routes>
      <Route path='/' element={<Login/>} ></Route>
      <Route path='/login' element={<Login1/>}>
     
     
      </Route>
       <Route path='/dash' element={<Dashboard/>}></Route>
     </Routes>
      
     </BrowserRouter>
    </div>
  );
}

export default App;
