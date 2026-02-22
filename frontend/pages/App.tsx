import React from 'react';
import Navbar from "./Navbar";

const App = ({ Component }) => {
   return (
       <div>
           <Navbar/>
           <Component/>
       </div>
   );
};

export default App;