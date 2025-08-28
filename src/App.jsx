import { Routes, Route } from 'react-router-dom';
import LoginPage from './LoginPage';
import FounderHome from './FounderHome';

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/founder-home" element={<FounderHome />} />
      </Routes>
    </div>
  );
}

export default App;
