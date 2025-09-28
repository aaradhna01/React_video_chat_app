import {Routes, Route} from 'react-router-dom'
import './App.css';
import LobbyScreen from './screens/Lobby';
import { SocketProvider } from './context/SocketProvider';
import RoomPage from './screens/Room';

function App() {
  return (
      <SocketProvider>

    <div className="App"> 
    <Routes>
      <Route path="/" element={<LobbyScreen />} />
      <Route path="/room/:roomId" element={<RoomPage />} />

    </Routes>
    </div>
        </SocketProvider>
  );

}

export default App;

