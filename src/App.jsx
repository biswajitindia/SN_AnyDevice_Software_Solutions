import React from "react";
import { initAioha } from '@aioha/aioha'
import { AiohaProvider } from '@aioha/react-ui'
import '@aioha/react-ui/dist/build.css'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Login } from "./components/Login";
import Dashboard from "./components/Dashbord";
import AiohaPage from "./components/AiohaPage";


// Initialize Aioha
const aioha = initAioha();

function App() {
  return (
    <AiohaProvider aioha={aioha}>
      <AiohaPage/>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </Router>
    </AiohaProvider>
  );
}

export default App;







// import { initAioha } from '@aioha/aioha'
// import { AiohaProvider } from '@aioha/react-ui'
// import AiohaPage from "./components/AiohaPage";

// // See options: https://aioha.dev/docs/core/usage#instantiation
// const aioha = initAioha()

// const App = () => {
//   return (
//     <AiohaProvider aioha={aioha}>
      // <AiohaPage />
//     </AiohaProvider>
//   )
// }
// export default App;