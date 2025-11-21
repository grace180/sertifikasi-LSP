import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Student from './student';
import CreateStudent from './CreateStudent';
import UpdateStudent from './updateStudent';


function App() {
  return (
    <div className='App'>  
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Student />} />
          <Route path='/create' element={<CreateStudent />} />
          <Route path='/update/:id' element={<UpdateStudent />} />
        
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
