import { Routes, Route } from 'react-router';
import './App.css';
import Header from './pages/header/Header';
import Dashboard from './pages/dashboard/Dashboard';
import NoMatch from './pages/noMatch/NoMatch';
import AddFuncionario from './pages/funcionario/AddFuncionario';
import UpdateFuncionario from './pages/funcionario/UpdateFuncionario';

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Dashboard/>} />
        <Route path="/funcionario" element={<AddFuncionario/>} />
        <Route path="/funcionario/:id" element={<UpdateFuncionario/>} />
        <Route path="*" element={<NoMatch/>} />
      </Routes>
    </>
  );
}

export default App;
