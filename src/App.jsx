import { Routes, Route } from 'react-router'
import Office from './components/Office'
import LibraryLogin from './components/LibraryLogin'
import LibraryMain from './components/LibraryMain'

function App() {
  return (
    <Routes>
      <Route path="/" element={<LibraryLogin />} />
      <Route path="/Office" element={<Office />} />
      <Route path="/main" element={<LibraryMain />} />
    </Routes>
  )
}

export default App