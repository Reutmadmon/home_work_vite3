import { BrowserRouter, Routes, Route } from "react-router-dom";

import './App.css'
import Home from './pages/Home';
import About from './pages/About';
import Page404 from './pages/Page404';
import Header from './components/Header';
import AppContextProvider from './context/AppContext';
import StudentPage from './pages/StudentPage';


function App() {


  return (
    <AppContextProvider>
      <BrowserRouter>
        {/* header */}
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/students" element={<StudentPage />} />
          <Route path="*" element={<Page404 />} />
        </Routes>
      </BrowserRouter>
    </AppContextProvider>
  )
}

export default App
