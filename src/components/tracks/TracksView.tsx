import React, { useState } from 'react';
import { Music, Target, TrendingUp, BarChart2, Search, Filter, Sliders, RefreshCw, MoreHorizontal, Tag, Download, Trash2, CheckCircle, Eye, ExternalLink, Sparkles } from 'lucide-react';
import { StatsCard } from '../common/StatsCard';
import { StatusBadge } from '../common/StatusBadge';
export function TracksView() {
  const [viewMode, setViewMode] = useState<'table' | 'card' | 'kanban'>('table');
  const [selectedTrack, setSelectedTrack] = useState<any | null>(null);
  const [selectedTracks, setSelectedTracks] = useState<number[]>([]);
  // Mock data
  const tracks = [{
    id: 1,
    name: 'Razor',
    artist: 'Unknown',
    playlist: 'Fresh Finds Heavy',
    label: 'Unknown label',
    songwriter: 'Unknown',
    score: 'High 8',
    hasISRC: false,
    isAPI: true
  }, {
    id: 2,
    name: 'A FAWN FLAYED',
    artist: 'Unknown',
    playlist: 'Fresh Finds Heavy',
    label: 'Unknown label',
    songwriter: 'Unknown',
    score: 'High 8',
    hasISRC: false,
    isAPI: true
  }, {
    id: 3,
    name: 'Haunting',
    artist: 'Unknown',
    playlist: 'Fresh Finds Heavy',
    label: 'Unknown label',
    songwriter: 'Unknown',
    score: 'High 8',
    hasISRC: false,
    isAPI: true
  }, {
    id: 4,
    name: 'Regicide',
    artist: 'Unknown',
    playlist: 'Fresh Finds Heavy',
    label: 'Unknown label',
    songwriter: 'Unknown',
    score: 'High 8',
    hasISRC: false,
    isAPI: true
  }, {
    id: 5,
    name: 'Blackest Void',
    artist: 'Unknown',
    playlist: 'Fresh Finds Heavy',
    label: 'Unknown label',
    songwriter: 'Unknown',
    score: 'High 8',
    hasISRC: false,
    isAPI: true
  }];
  // Mock selected track details
  const selectedDetails = {
    id: 1,
    name: 'Razor',
    score: 'High Score: 8',
    hasISRC: false,
    isAPI: true,
    playlist: 'Fresh Finds Heavy',
    label: 'Unknown',
    added: 'about 11 hours ago'
  };
  const handleTrackSelection = (trackId: number) => {
    if (selectedTracks.includes(trackId)) {
      setSelectedTracks(selectedTracks.filter(id => id !== trackId));
    } else {
      setSelectedTracks([...selectedTracks, trackId]);
    }
  };
  const handleSelectAll = () => {
    if (selectedTracks.length === tracks.length) {
      setSelectedTracks([]);
    } else {
      setSelectedTracks(tracks.map(track => track.id));
    }
  };
  return <div className="space-y-6 animate-slide-up">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard title="Total Tracks" value="225" icon={<Music className="h-6 w-6 text-primary" />} color="bg-primary/20" />
        <StatsCard title="High Potential" value="150" icon={<Target className="h-6 w-6 text-success" />} color="bg-success/20" subtitle="Score 7-10" />
        <StatsCard title="Medium Potential" value="75" icon={<TrendingUp className="h-6 w-6 text-warning" />} color="bg-warning/20" subtitle="Score 4-6" />
        <StatsCard title="Avg Score" value="7.0" icon={<BarChart2 className="h-6 w-6 text-secondary" />} color="bg-secondary/20" subtitle="Out of 10" />
      </div>
      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-3">
        <button className="inline-flex items-center px-6 py-3 border border-transparent rounded-xl text-sm font-medium text-white bg-gradient-to-r from-primary to-secondary hover:shadow-lg hover:shadow-primary/50 focus:outline-none transition-all duration-200 hover:scale-105">
          <RefreshCw className="h-4 w-4 mr-2" />
          Fetch Data
        </button>
        <button className="inline-flex items-center px-4 py-3 border border-white/10 rounded-xl text-sm font-medium text-textPrimary bg-white/5 backdrop-blur-lg hover:bg-white/10 hover:border-white/20 focus:outline-none transition-all duration-200">
          <Filter className="h-4 w-4 mr-2" />
          Enrich (MB)
        </button>
        <button className="inline-flex items-center px-4 py-3 border border-white/10 rounded-xl text-sm font-medium text-textPrimary bg-white/5 backdrop-blur-lg hover:bg-white/10 hover:border-white/20 focus:outline-none transition-all duration-200">
          <Filter className="h-4 w-4 mr-2" />
          Enrich (Credits)
        </button>
        <button className="inline-flex items-center px-4 py-3 border border-white/10 rounded-xl text-sm font-medium text-textPrimary bg-white/5 backdrop-blur-lg hover:bg-white/10 hover:border-white/20 focus:outline-none transition-all duration-200">
          <MoreHorizontal className="h-4 w-4" />
        </button>
      </div>
      {/* Filters */}
      <div className="flex flex-col lg:flex-row gap-3">
        <select className="px-4 py-3 border border-white/10 rounded-xl text-sm font-medium text-textPrimary bg-white/5 backdrop-blur-lg hover:bg-white/10 focus:outline-none focus:border-primary/50 transition-all duration-200">
          <option>Latest</option>
          <option>Week 45</option>
          <option>Week 44</option>
          <option>Week 43</option>
        </select>
        <select className="px-4 py-3 border border-white/10 rounded-xl text-sm font-medium text-textPrimary bg-white/5 backdrop-blur-lg hover:bg-white/10 focus:outline-none focus:border-primary/50 transition-all duration-200">
          <option>All Playlists</option>
          <option>Fresh Finds Heavy</option>
          <option>DistroKid Wheel of Playlist</option>
        </select>
        <select className="px-4 py-3 border border-white/10 rounded-xl text-sm font-medium text-textPrimary bg-white/5 backdrop-blur-lg hover:bg-white/10 focus:outline-none focus:border-primary/50 transition-all duration-200">
          <option>All Tags</option>
          <option>Follow Up</option>
          <option>Contacted</option>
        </select>
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-textSecondary" />
          <input type="text" placeholder="Search tracks, artists, labels..." className="pl-12 pr-4 py-3 w-full bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl text-sm text-textPrimary placeholder-textSecondary focus:border-primary/50 focus:bg-white/10 transition-all duration-200" />
        </div>
        <button className="inline-flex items-center px-4 py-3 border border-white/10 rounded-xl text-sm font-medium text-textPrimary bg-white/5 backdrop-blur-lg hover:bg-white/10 hover:border-white/20 focus:outline-none transition-all duration-200 whitespace-nowrap">
          <Sliders className="h-4 w-4 mr-2" />
          Completeness Filters
        </button>
      </div>
      {/* View Mode and Results Count */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-2">
          <button onClick={() => setViewMode('table')} className={`inline-flex items-center px-3 py-2 border rounded-xl text-sm font-medium transition-all duration-200 ${viewMode === 'table' ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/30' : 'border-white/10 text-textSecondary bg-white/5 hover:text-textPrimary hover:bg-white/10'}`}>
            <svg className="h-4 w-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
            </svg>
            Table
          </button>
          <button onClick={() => setViewMode('card')} className={`inline-flex items-center px-3 py-2 border rounded-xl text-sm font-medium transition-all duration-200 ${viewMode === 'card' ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/30' : 'border-white/10 text-textSecondary bg-white/5 hover:text-textPrimary hover:bg-white/10'}`}>
            <svg className="h-4 w-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
            Card
          </button>
          <button onClick={() => setViewMode('kanban')} className={`inline-flex items-center px-3 py-2 border rounded-xl text-sm font-medium transition-all duration-200 ${viewMode === 'kanban' ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/30' : 'border-white/10 text-textSecondary bg-white/5 hover:text-textPrimary hover:bg-white/10'}`}>
            <svg className="h-4 w-4 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
            </svg>
            Kanban
          </button>
        </div>
        <div className="text-sm font-medium text-textSecondary">
          225 results
        </div>
      </div>
      {/* Selection Bar */}
      {selectedTracks.length > 0 && <div className="fixed bottom-0 inset-x-0 pb-6 z-30 animate-fade-in">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-xl shadow-lg bg-white/5 backdrop-blur-xl ring-1 ring-white/10 p-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-textPrimary">
                  {selectedTracks.length} selected
                </span>
                <div className="flex gap-2">
                  <button className="inline-flex items-center px-3 py-2 border border-transparent rounded-xl text-sm font-medium text-white bg-gradient-to-r from-primary to-secondary hover:shadow-lg hover:shadow-primary/50 focus:outline-none transition-all duration-200">
                    <Tag className="h-4 w-4 mr-1.5" />
                    Tag
                  </button>
                  <button className="inline-flex items-center px-3 py-2 border border-transparent rounded-xl text-sm font-medium text-white bg-gradient-to-r from-primary to-secondary hover:shadow-lg hover:shadow-primary/50 focus:outline-none transition-all duration-200">
                    <Download className="h-4 w-4 mr-1.5" />
                    Export
                  </button>
                  <button className="inline-flex items-center px-3 py-2 border border-white/10 rounded-xl text-sm font-medium text-textPrimary bg-white/5 hover:bg-white/10 hover:border-white/20 focus:outline-none transition-all duration-200">
                    <Trash2 className="h-4 w-4 mr-1.5" />
                    Clear
                  </button>
                </div>
              </div>
              <button className="inline-flex items-center p-1 rounded-xl text-textSecondary hover:text-textPrimary hover:bg-white/10 focus:outline-none transition-colors" onClick={() => setSelectedTracks([])}>
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>}
      {/* Table */}
      {viewMode === 'table' && <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 overflow-hidden">
          <table className="min-w-full divide-y divide-white/10">
            <thead className="bg-white/5">
              <tr>
                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-textSecondary uppercase tracking-wider">
                  <div className="flex items-center">
                    <input type="checkbox" className="h-4 w-4 text-primary focus:ring-primary border-white/20 rounded bg-white/5" checked={selectedTracks.length === tracks.length} onChange={handleSelectAll} />
                  </div>
                </th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-textSecondary uppercase tracking-wider">
                  Track
                </th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-textSecondary uppercase tracking-wider">
                  Artist
                </th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-textSecondary uppercase tracking-wider">
                  Playlist
                </th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-textSecondary uppercase tracking-wider">
                  Label / Publisher
                </th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-textSecondary uppercase tracking-wider">
                  Songwriter
                </th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-textSecondary uppercase tracking-wider">
                  Score
                </th>
                <th scope="col" className="relative px-6 py-4">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {tracks.map(track => <tr key={track.id} className={`hover:bg-white/5 cursor-pointer transition-all duration-200 ${selectedTracks.includes(track.id) ? 'bg-white/5' : ''}`}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <input type="checkbox" className="h-4 w-4 text-primary focus:ring-primary border-white/20 rounded bg-white/5" checked={selectedTracks.includes(track.id)} onChange={() => handleTrackSelection(track.id)} onClick={e => e.stopPropagation()} />
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap" onClick={() => setSelectedTrack(selectedDetails)}>
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary/20 rounded-lg">
                        <Music className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-textPrimary">
                          {track.name}
                        </div>
                        <div className="flex items-center mt-1 gap-1">
                          {!track.hasISRC && <StatusBadge status="No ISRC" size="sm" />}
                          {track.isAPI && <StatusBadge status="API" size="sm" />}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-textSecondary">
                      {track.artist}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-textSecondary">
                      {track.playlist}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-textSecondary">
                      {track.label}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-textSecondary">
                      {track.songwriter}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <StatusBadge status={track.score} />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button className="text-textSecondary hover:text-textPrimary transition-colors p-2 rounded-lg hover:bg-white/10">
                      <MoreHorizontal className="h-5 w-5" />
                    </button>
                  </td>
                </tr>)}
            </tbody>
          </table>
        </div>}
      {/* Sidebar Detail Panel */}
      {selectedTrack && <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 flex justify-end animate-fade-in">
          <div className="bg-white/5 backdrop-blur-xl w-full max-w-md border-l border-white/10 overflow-y-auto animate-slide-in-right">
            <div className="p-6">
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-start gap-3 flex-1">
                  <div className="p-3 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl flex-shrink-0">
                    <Music className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h2 className="text-xl font-bold font-display text-textPrimary break-words">
                      {selectedTrack.name}
                    </h2>
                  </div>
                </div>
                <button className="text-textSecondary hover:text-textPrimary transition-colors p-2 rounded-xl hover:bg-white/10 flex-shrink-0 ml-2" onClick={() => setSelectedTrack(null)}>
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              {/* Status Section */}
              <div className="mb-6">
                <h3 className="text-xs font-semibold text-textSecondary uppercase tracking-wider mb-3">
                  Status
                </h3>
                <div className="flex flex-wrap gap-2">
                  <StatusBadge status={selectedTrack.score} />
                  {!selectedTrack.hasISRC && <StatusBadge status="No ISRC" />}
                  {selectedTrack.isAPI && <StatusBadge status="API" />}
                </div>
              </div>
              {/* Metadata Section */}
              <div className="mb-6">
                <h3 className="text-xs font-semibold text-textSecondary uppercase tracking-wider mb-3">
                  Metadata
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white/5 backdrop-blur-lg p-3 rounded-xl border border-white/10">
                    <p className="text-xs text-textSecondary mb-1">Playlist</p>
                    <p className="text-sm font-semibold text-textPrimary">
                      {selectedTrack.playlist}
                    </p>
                  </div>
                  <div className="bg-white/5 backdrop-blur-lg p-3 rounded-xl border border-white/10">
                    <p className="text-xs text-textSecondary mb-1">Label</p>
                    <p className="text-sm font-semibold text-textPrimary">
                      {selectedTrack.label}
                    </p>
                  </div>
                  <div className="bg-white/5 backdrop-blur-lg p-3 rounded-xl border border-white/10 col-span-2">
                    <p className="text-xs text-textSecondary mb-1">Added</p>
                    <p className="text-sm font-semibold text-textPrimary">
                      {selectedTrack.added}
                    </p>
                  </div>
                </div>
              </div>
              {/* Actions Section */}
              <div className="space-y-3">
                <h3 className="text-xs font-semibold text-textSecondary uppercase tracking-wider mb-3">
                  Actions
                </h3>
                <button className="flex items-center justify-center w-full px-4 py-3 border border-transparent rounded-xl text-sm font-medium text-white bg-gradient-to-r from-primary to-secondary hover:shadow-lg hover:shadow-primary/50 focus:outline-none transition-all duration-200 hover:scale-105">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Enrich Data (MusicBrainz)
                </button>
                <button className="flex items-center justify-center w-full px-4 py-3 border border-white/10 rounded-xl text-sm font-medium text-textPrimary bg-white/5 backdrop-blur-lg hover:bg-white/10 hover:border-white/20 focus:outline-none transition-all duration-200">
                  <Music className="h-4 w-4 mr-2" />
                  Enrich Data (Spotify Credits)
                </button>
                <button className="flex items-center justify-center w-full px-4 py-3 border border-white/10 rounded-xl text-sm font-medium text-textPrimary bg-white/5 backdrop-blur-lg hover:bg-white/10 hover:border-white/20 focus:outline-none transition-all duration-200">
                  <Tag className="h-4 w-4 mr-2" />
                  Add Tags
                </button>
                <button className="flex items-center justify-center w-full px-4 py-3 border border-white/10 rounded-xl text-sm font-medium text-textPrimary bg-white/5 backdrop-blur-lg hover:bg-white/10 hover:border-white/20 focus:outline-none transition-all duration-200">
                  <Eye className="h-4 w-4 mr-2" />
                  Contact Artist
                </button>
                <button className="flex items-center justify-center w-full px-4 py-3 border border-white/10 rounded-xl text-sm font-medium text-textPrimary bg-white/5 backdrop-blur-lg hover:bg-white/10 hover:border-white/20 focus:outline-none transition-all duration-200">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Open in Spotify
                </button>
              </div>
              {/* Activity History */}
              <div className="mt-6 pt-6 border-t border-white/10">
                <h3 className="text-xs font-semibold text-textSecondary uppercase tracking-wider mb-3">
                  Activity History
                </h3>
                <p className="text-sm text-textSecondary">
                  No activity recorded yet
                </p>
              </div>
            </div>
          </div>
        </div>}
    </div>;
}