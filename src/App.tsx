import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './layouts/Layout';
import Home from './pages/Home';
import MonumentDetail from './pages/MonumentDetail';
import Explore from './pages/Explore';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="explore" element={<Explore />} />
          <Route path="monument/detail" element={<MonumentDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
