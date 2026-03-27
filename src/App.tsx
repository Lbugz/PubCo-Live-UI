import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { PlaylistsView } from './components/playlists/PlaylistsView';
import { TracksView } from './components/tracks/TracksView';
import { AutomationView } from './components/automation/AutomationView';
export function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  return <Router>
      <div className="flex h-screen bg-background">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <div className="flex flex-col flex-1 overflow-hidden">
          <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
          <main className="flex-1 overflow-y-auto p-4 md:p-6">
            <Routes>
              <Route path="/" element={<TracksView />} />
              <Route path="/playlists" element={<PlaylistsView />} />
              <Route path="/automation" element={<AutomationView />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>;
}