// import { useState } from 'react'

// import './App.css'
// import PlayerForm from './components/PlayerForm';
// import { PlayerList } from './components/PlayerList';
// import { Container, Nav, Navbar } from 'react-bootstrap';
// import Footer from './components/footer';

// function App() {
//   const [activeView, setActiveView] = useState('players'); 
//   const [playerToEdit, setPlayerToEdit] = useState(null);

//   const handleEditPlayer = (player) => {
//     setPlayerToEdit(player);
//     setActiveView('add-player');
//   };

//   const handleAddPlayerClick = () => {
//     setPlayerToEdit(null); 
//     setActiveView('add-player');
//   };

//   const handleFormClose = () => {
//     setPlayerToEdit(null);
//     setActiveView('players');
//   };

//   return (
//     <div className="d-flex flex-column min-vh-100"> {/* Makes footer stick to bottom */}
//       <Navbar bg="dark" variant="dark" expand="lg">
//         <Container>
//           <Navbar.Brand href="#home">Player Training App</Navbar.Brand>
//           <Navbar.Toggle aria-controls="basic-navbar-nav" />
//           <Navbar.Collapse id="basic-navbar-nav">
//             <Nav className="me-auto">
//               <Nav.Link onClick={() => setActiveView('players')} active={activeView === 'players'}>
//                 Players
//               </Nav.Link>
//               <Nav.Link onClick={() => handleAddPlayerClick()} active={activeView === 'add-player' && !playerToEdit}>
//                 Add Player
//               </Nav.Link>
//             </Nav>
//           </Navbar.Collapse>
//         </Container>
//       </Navbar>

//       <Container className="mt-4 flex-grow-1"> {/* Makes content fill remaining height */}
//         {activeView === 'players' && (
//           <PlayerList onEdit={handleEditPlayer} onAddCandidate={handleAddPlayerClick} />
//         )}
//         {activeView === 'add-player' && (
//           <PlayerForm player={playerToEdit} onCancel={handleFormClose} onSave={handleFormClose} />
//         )}
//       </Container>

//       <Footer /> {/* 👈 Add Footer here */}
//     </div>
//   );
// }

// export default App;


import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';

import './App.css';
import PlayerForm from './components/PlayerForm';
import { PlayerList } from './components/PlayerList';
import Footer from './components/footer';
import Home from './components/Home'; // Adjust the path if needed

import { Container, Nav, Navbar } from 'react-bootstrap';

function App() {
  const [playerToEdit, setPlayerToEdit] = useState(null);

  const handleEditPlayer = (player) => {
    setPlayerToEdit(player);
  };

  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        <Navbar bg="dark" variant="dark" expand="lg">
          <Container>
            <Navbar.Brand href="/">Player Training App</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="me-auto">
                {/* <Nav.Link href="/">Home</Nav.Link> */}
                <Nav.Link href="/players">Players</Nav.Link>
                <Nav.Link href="/add-player">Add Player</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        <Container className="mt-4 flex-grow-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/players" element={<PlayerList onEdit={handleEditPlayer} onAddCandidate={() => setPlayerToEdit(null)} />} />
            <Route path="/add-player" element={<PlayerForm player={playerToEdit} onCancel={() => setPlayerToEdit(null)} onSave={() => setPlayerToEdit(null)} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Container>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
