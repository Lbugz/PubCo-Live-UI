import React, { useState } from 'react';
import { Music, CheckCircle2, PauseCircle, AlertCircle, MoreVertical, Search, ExternalLink, RefreshCw, Eye, Filter, Sparkles } from 'lucide-react';
import { StatsCard } from '../common/StatsCard';
import { StatusBadge } from '../common/StatusBadge';
export function PlaylistsView() {
  const [selectedPlaylist, setSelectedPlaylist] = useState<any | null>(null);
  // Mock data for demonstration
  const playlists = [{
    id: 1,
    name: 'Butter',
    source: 'Spotify',
    tracks: '—',
    curator: '—',
    followers: '—',
    lastUpdated: 'Nov 8, 2025',
    status: 'restricted',
    isEditorial: true
  }, {
    id: 2,
    name: 'DistroKid Rap Scallion',
    source: 'Spotify',
    tracks: 50,
    curator: '—',
    followers: '—',
    lastUpdated: 'Nov 6, 2025',
    status: 'accessible',
    isEditorial: false
  }, {
    id: 3,
    name: 'DistroKid Wheel of Playlist',
    source: 'Spotify',
    tracks: 2000,
    curator: '—',
    followers: '—',
    lastUpdated: 'Nov 6, 2025',
    status: 'accessible',
    isEditorial: false
  }, {
    id: 4,
    name: 'Fresh Finds',
    source: 'Spotify',
    tracks: '—',
    curator: '—',
    followers: '—',
    lastUpdated: 'Nov 7, 2025',
    status: 'restricted',
    isEditorial: true
  }, {
    id: 5,
    name: 'Fresh Finds Heavy',
    source: 'Spotify',
    tracks: '—',
    curator: '—',
    followers: '—',
    lastUpdated: 'Nov 8, 2025',
    status: 'restricted',
    isEditorial: true
  }, {
    id: 6,
    name: 'Fresh Finds Hop-Hop',
    source: 'Spotify',
    tracks: '—',
    curator: '—',
    followers: '—',
    lastUpdated: 'Nov 8, 2025',
    status: 'restricted',
    isEditorial: true
  }];
  // Mock selected playlist details
  const selectedDetails = {
    id: 3,
    name: 'DistroKid Wheel of Playlist',
    status: 'accessible',
    totalTracks: 2000,
    tracksInDb: 200,
    lastFetchCount: 100,
    followers: '—',
    source: 'Spotify',
    lastFetched: 'Nov 6, 2025',
    lastUpdated: 'Nov 6, 2025',
    fetchMethod: 'API',
    playlistId: '6H2Cjyh1t6gYVwc5DS9WRg'
  };
  return <div className="space-y-6 animate-slide-up">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard title="Total Playlists" value="27" icon={<Music className="h-6 w-6 text-primary" />} color="bg-primary/20" />
        <StatsCard title="Active" value="0" icon={<CheckCircle2 className="h-6 w-6 text-success" />} color="bg-success/20" />
        <StatsCard title="Paused" value="0" icon={<PauseCircle className="h-6 w-6 text-warning" />} color="bg-warning/20" />
        <StatsCard title="Errors" value="0" icon={<AlertCircle className="h-6 w-6 text-error" />} color="bg-error/20" />
      </div>
      {/* Search and Filters */}
      <div className="flex flex-col lg:flex-row gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-textSecondary" />
          <input type="text" placeholder="Search playlists..." className="pl-12 pr-4 py-3 w-full bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl text-sm text-textPrimary placeholder-textSecondary focus:border-primary/50 focus:bg-white/10 transition-all duration-200" />
        </div>
        <select className="px-4 py-3 border border-white/10 rounded-xl text-sm font-medium text-textPrimary bg-white/5 backdrop-blur-lg hover:bg-white/10 focus:outline-none focus:border-primary/50 transition-all duration-200">
          <option>All Sources</option>
          <option>Spotify</option>
          <option>Unknown</option>
        </select>
        <button className="inline-flex items-center px-4 py-3 border border-white/10 rounded-xl text-sm font-medium text-textPrimary bg-white/5 backdrop-blur-lg hover:bg-white/10 hover:border-white/20 focus:outline-none transition-all duration-200 whitespace-nowrap">
          <Filter className="h-4 w-4 mr-2" />
          More Filters
        </button>
      </div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h3 className="text-lg font-semibold text-textPrimary">27 Playlists</h3>
        <button className="inline-flex items-center px-6 py-3 border border-transparent rounded-xl text-sm font-medium text-white bg-gradient-to-r from-primary to-secondary hover:shadow-lg hover:shadow-primary/50 focus:outline-none transition-all duration-200 hover:scale-105">
          <RefreshCw className="h-4 w-4 mr-2" />
          Fetch All
        </button>
      </div>
      {/* Table */}
      <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 overflow-hidden">
        <table className="min-w-full divide-y divide-white/10">
          <thead className="bg-white/5">
            <tr>
              <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-textSecondary uppercase tracking-wider">
                Name
              </th>
              <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-textSecondary uppercase tracking-wider">
                Source
              </th>
              <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-textSecondary uppercase tracking-wider">
                Tracks
              </th>
              <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-textSecondary uppercase tracking-wider">
                Curator
              </th>
              <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-textSecondary uppercase tracking-wider">
                Followers
              </th>
              <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-textSecondary uppercase tracking-wider">
                Last Updated
              </th>
              <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-textSecondary uppercase tracking-wider">
                Status
              </th>
              <th scope="col" className="relative px-6 py-4">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {playlists.map(playlist => <tr key={playlist.id} className="hover:bg-white/5 cursor-pointer transition-all duration-200" onClick={() => setSelectedPlaylist(selectedDetails)}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/20 rounded-lg">
                      <Music className="h-4 w-4 text-primary" />
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="text-sm font-medium text-textPrimary">
                        {playlist.name}
                      </div>
                      {playlist.isEditorial && <StatusBadge status="Editorial" size="sm" />}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-textSecondary">
                    {playlist.source}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-textSecondary">
                    {playlist.tracks}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-textSecondary">
                    {playlist.curator}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-textSecondary">
                    {playlist.followers}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-textSecondary">
                    {playlist.lastUpdated}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <StatusBadge status={playlist.status} />
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button className="text-textSecondary hover:text-textPrimary transition-colors p-2 rounded-lg hover:bg-white/10">
                    <MoreVertical className="h-5 w-5" />
                  </button>
                </td>
              </tr>)}
          </tbody>
        </table>
      </div>
      {/* Sidebar Detail Panel */}
      {selectedPlaylist && <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 flex justify-end animate-fade-in">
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
                      {selectedPlaylist.name}
                    </h2>
                  </div>
                </div>
                <button className="text-textSecondary hover:text-textPrimary transition-colors p-2 rounded-xl hover:bg-white/10 flex-shrink-0 ml-2" onClick={() => setSelectedPlaylist(null)}>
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
                <StatusBadge status={selectedPlaylist.status} />
              </div>
              {/* Metadata Section */}
              <div className="mb-6">
                <h3 className="text-xs font-semibold text-textSecondary uppercase tracking-wider mb-3">
                  Metadata
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white/5 backdrop-blur-lg p-3 rounded-xl border border-white/10">
                    <p className="text-xs text-textSecondary mb-1">
                      Total Tracks
                    </p>
                    <p className="text-sm font-semibold text-textPrimary">
                      {selectedPlaylist.totalTracks}
                    </p>
                  </div>
                  <div className="bg-white/5 backdrop-blur-lg p-3 rounded-xl border border-white/10">
                    <p className="text-xs text-textSecondary mb-1">
                      Tracks in DB
                    </p>
                    <p className="text-sm font-semibold text-textPrimary">
                      {selectedPlaylist.tracksInDb}
                    </p>
                  </div>
                  <div className="bg-white/5 backdrop-blur-lg p-3 rounded-xl border border-white/10">
                    <p className="text-xs text-textSecondary mb-1">
                      Last Fetch Count
                    </p>
                    <p className="text-sm font-semibold text-textPrimary">
                      {selectedPlaylist.lastFetchCount}
                    </p>
                  </div>
                  <div className="bg-white/5 backdrop-blur-lg p-3 rounded-xl border border-white/10">
                    <p className="text-xs text-textSecondary mb-1">Followers</p>
                    <p className="text-sm font-semibold text-textPrimary">
                      {selectedPlaylist.followers}
                    </p>
                  </div>
                  <div className="bg-white/5 backdrop-blur-lg p-3 rounded-xl border border-white/10">
                    <p className="text-xs text-textSecondary mb-1">Source</p>
                    <p className="text-sm font-semibold text-textPrimary">
                      {selectedPlaylist.source}
                    </p>
                  </div>
                  <div className="bg-white/5 backdrop-blur-lg p-3 rounded-xl border border-white/10">
                    <p className="text-xs text-textSecondary mb-1">
                      Last Fetched
                    </p>
                    <p className="text-sm font-semibold text-textPrimary">
                      {selectedPlaylist.lastFetched}
                    </p>
                  </div>
                  <div className="bg-white/5 backdrop-blur-lg p-3 rounded-xl border border-white/10">
                    <p className="text-xs text-textSecondary mb-1">
                      Last Updated
                    </p>
                    <p className="text-sm font-semibold text-textPrimary">
                      {selectedPlaylist.lastUpdated}
                    </p>
                  </div>
                  <div className="bg-white/5 backdrop-blur-lg p-3 rounded-xl border border-white/10">
                    <p className="text-xs text-textSecondary mb-1">
                      Fetch Method
                    </p>
                    <p className="text-sm font-semibold text-textPrimary">
                      {selectedPlaylist.fetchMethod}
                    </p>
                  </div>
                </div>
              </div>
              {/* Playlist ID Section */}
              <div className="mb-6">
                <h3 className="text-xs font-semibold text-textSecondary uppercase tracking-wider mb-3">
                  Playlist ID
                </h3>
                <div className="bg-white/5 backdrop-blur-lg p-3 rounded-xl border border-white/10">
                  <code className="text-xs text-textSecondary break-all font-mono">
                    {selectedPlaylist.playlistId}
                  </code>
                </div>
              </div>
              {/* Actions Section */}
              <div className="space-y-3">
                <h3 className="text-xs font-semibold text-textSecondary uppercase tracking-wider mb-3">
                  Actions
                </h3>
                <button className="flex items-center justify-center w-full px-4 py-3 border border-transparent rounded-xl text-sm font-medium text-white bg-gradient-to-r from-primary to-secondary hover:shadow-lg hover:shadow-primary/50 focus:outline-none transition-all duration-200 hover:scale-105">
                  <Eye className="h-4 w-4 mr-2" />
                  View Tracks
                </button>
                <button className="flex items-center justify-center w-full px-4 py-3 border border-white/10 rounded-xl text-sm font-medium text-textPrimary bg-white/5 backdrop-blur-lg hover:bg-white/10 hover:border-white/20 focus:outline-none transition-all duration-200">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Fetch Data
                </button>
                <button className="flex items-center justify-center w-full px-4 py-3 border border-white/10 rounded-xl text-sm font-medium text-textPrimary bg-white/5 backdrop-blur-lg hover:bg-white/10 hover:border-white/20 focus:outline-none transition-all duration-200">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Open in Spotify
                </button>
              </div>
            </div>
          </div>
        </div>}
    </div>;
}