import { Routes, Route, Outlet } from 'react-router-dom';
import Home from './pages/Home';
import TerminalPage from './pages/TerminalPage';
import ConnectTerminal from './pages/ConnectTerminal';
import Nav from './components/Nav';
import Footer from './components/Footer';
import NotFound from './pages/NotFound';

function MainLayout() {
  return (
    <div className="sheet">
      <Nav />
      <main className="page">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/term" element={<ConnectTerminal />} />
      </Route>

      <Route path="/term/:code" element={<TerminalPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
