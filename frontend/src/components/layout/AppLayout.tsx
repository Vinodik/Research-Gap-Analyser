import React from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { ScientificBackdrop } from '../common/ScientificBackdrop';
import { ParticleBackground3D } from '../3d/ParticleBackground3D';

export const AppLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#050914] text-slate-100 flex flex-col font-sans relative overflow-hidden">
      {/* Crystal-Clear Research Photographic Wallpaper & Tint Scrim */}
      <ScientificBackdrop />

      {/* 3D Ambient Synaptic Node Constellation */}
      <ParticleBackground3D density={35} interactive={true} />

      {/* Matching Obsidian Glass Header */}
      <Header />

      {/* Main Workspace Frame */}
      <div className="flex-1 flex overflow-hidden relative z-10">
        <Sidebar />
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 scroll-smooth">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
