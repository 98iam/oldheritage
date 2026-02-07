import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './layouts/Layout';
import Home from './pages/Home';
import MonumentDetail from './pages/MonumentDetail';
import Explore from './pages/Explore';
import About from './pages/About';
import YouTube from './pages/YouTube';
import VideoDetail from './pages/VideoDetail';

// App version: 2.0 - YouTube API Integration

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="explore" element={<Explore />} />
          <Route path="about" element={<About />} />
          <Route path="youtube" element={<YouTube />} />
          <Route path="video/:id" element={<VideoDetail />} />
          <Route path="monument/:id" element={<MonumentDetail />} />
          {/* Legacy route redirect */}
          <Route path="monument/detail" element={<Explore />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
