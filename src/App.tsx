import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import ActivityDetail from './components/ActivityDetail';
import Home from './pages/Home';
import ItineraryBuilder from './pages/ItineraryBuilder';
import ItineraryResult from './pages/ItineraryResult';

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/activity/:id" element={<ActivityDetail />} />
          <Route path="/create-itinerary" element={<ItineraryBuilder />} />
          <Route path="/itinerary" element={<ItineraryResult />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
