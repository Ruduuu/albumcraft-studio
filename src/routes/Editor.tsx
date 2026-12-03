import React, { useRef, useEffect, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Konva from 'konva';
import { useEditorStore } from '../store/editorStore';
import { useProjectStore, loadProjectById } from '../store/projectStore';
import { fetchProjectById, saveRecoverySnapshot } from '../utils/storage';
import { useHistoryStore } from '../store/historyStore';
import { useAutoSave } from '../hooks/useAutoSave';
import { useKeyboard } from '../hooks/useKeyboard';
import AlbumCanvas from '../components/editor/Canvas/AlbumCanvas';
import TopToolbar from '../components/editor/Toolbar/TopToolbar';
import PageNavigator from '../components/editor/PageNavigator';
import RightSidebar from '../components/editor/Sidebar/RightSidebar';
import ContextMenu from '../components/ui/ContextMenu';
import FloatingElementBar from '../components/editor/FloatingElementBar';
import type { SidebarPanel } from '../types/album';
import {
  Layers,
  FileText,
  Square,
  Palette,
  LayoutGrid,
  Camera,
  Frame,
  Sparkles,
  Sticker,
  Bot,
} from 'lucide-react';

import TemplatesPanel from '../components/editor/Sidebar/panels/TemplatesPanel';
import PhotosPanel from '../components/editor/Sidebar/panels/PhotosPanel';
import LayersPanel from '../components/editor/Sidebar/panels/LayersPanel';
import BackgroundsPanel from '../components/editor/Sidebar/panels/BackgroundsPanel';
import ShapesPanel from '../components/editor/Sidebar/panels/ShapesPanel';
import TextPanel from '../components/editor/Sidebar/panels/TextPanel';
import FramesPanel from '../components/editor/Sidebar/panels/FramesPanel';
import ElementsPanel from '../components/editor/Sidebar/panels/ElementsPanel';
import StickersPanel from '../components/editor/Sidebar/panels/StickersPanel';
import AssistantPanel from '../components/editor/Sidebar/panels/AssistantPanel';

const SIDEBAR_TABS: Array<{ id: SidebarPanel; label: string; icon: React.ReactNode }> = [
  { id: 'templates', label: 'Templates', icon: <LayoutGrid size={16} /> },
  { id: 'photos', label: 'Photos', icon: <Camera size={16} /> },
  { id: 'backgrounds', label: 'BG', icon: <Palette size={16} /> },
  { id: 'frames', label: 'Frames', icon: <Frame size={16} /> },
  { id: 'elements', label: 'Assets', icon: <Sparkles size={16} /> },
  { id: 'text', label: 'Text', icon: <FileText size={16} /> },
  { id: 'stickers', label: 'Stickers', icon: <Sticker size={16} /> },
  { id: 'shapes', label: 'Shapes', icon: <Square size={16} /> },
  { id: 'assistant', label: 'AI Bot', icon: <Bot size={16} /> },
  { id: 'layers', label: 'Layers', icon: <Layers size={16} /> },
];

export default function Editor() {
  const navigate = useNavigate();
  const { projectId } = useParams<{ projectId?: string }>();
  const stageRef = useRef<Konva.Stage | null>(null);

  const editorStore = useEditorStore();
  const projectStore = useProjectStore();
  const historyStore = useHistoryStore();

  const { currentProject, saveProject } = projectStore;
  const { activePanel, currentPageData, setActivePanel, setCurrentPage } = editorStore;
  const { contextMenu } = editorStore;

  useAutoSave(30000);
  useKeyboard();

  // Load project if projectId provided
  useEffect(() => {
    let cancelled = false;
    if (projectId && (!currentProject || currentProject.id !== projectId)) {
      void (async () => {
        const project = (await fetchProjectById(projectId)) || loadProjectById(projectId);
        if (cancelled) return;
        if (project) {
          projectStore.loadProject(project);
          if (project.pages.length > 0) {
            setCurrentPage(project.pages[0]);
            historyStore.clearHistory();
            historyStore.pushHistory(project.pages[0], 'Open project');
          }
        } else {
          navigate('/');
        }
      })();
    } else if (currentProject && !currentPageData) {
      if (currentProject.pages.length > 0) {
        setCurrentPage(currentProject.pages[0]);
        historyStore.clearHistory();
        historyStore.pushHistory(currentProject.pages[0], 'Open project');
      }
    }
    return () => {
      cancelled = true;
    };
  }, [projectId, currentProject]);

  // Sync currentPageData back to project and write recovery snapshot
  useEffect(() => {
    if (!currentPageData || !currentProject) return;
    projectStore.updatePage(currentPageData.id, currentPageData);
    const latest = useProjectStore.getState().currentProject;
    if (latest) void saveRecoverySnapshot(latest);
  }, [currentPageData]);

  // Warn about unsaved changes on browser unload
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (projectStore.hasUnsavedChanges) {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [projectStore.hasUnsavedChanges]);

  const handleBack = useCallback(() => {
    if (projectStore.hasUnsavedChanges) {
      const confirmed = window.confirm('You have unsaved changes. Save before leaving?');
      if (confirmed) saveProject();
    }
    navigate('/');
  }, [projectStore.hasUnsavedChanges, saveProject, navigate]);

  if (!currentProject) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', flexDirection: 'column', gap: 16, color: 'var(--text-secondary)' }}>
        <div className="spinner" />
        <div>Loading project...</div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden', background: 'var(--bg-primary)' }}>
      <TopToolbar stageRef={stageRef} onBack={handleBack} />

      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {/* Left Sidebar */}
        <div
          style={{
            width: 300,
            flexShrink: 0,
            background: 'var(--bg-panel)',
            borderRight: '1px solid var(--border-subtle)',
            display: 'flex',
            overflow: 'hidden',
          }}
        >
          {/* Vertical icon rail for all 9 panels */}
          <div
            style={{
              width: 58,
              flexShrink: 0,
              background: 'var(--bg-secondary)',
              borderRight: '1px solid var(--border-subtle)',
              display: 'flex',
              flexDirection: 'column',
              padding: '6px 4px',
              gap: 4,
              overflowY: 'auto',
            }}
          >
            {SIDEBAR_TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActivePanel(tab.id)}
                title={tab.label}
                style={{
                  padding: '8px 2px',
                  border: 'none',
                  borderRadius: 6,
                  background: activePanel === tab.id ? 'var(--accent-muted)' : 'transparent',
                  color: activePanel === tab.id ? 'var(--accent-primary)' : 'var(--text-muted)',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 3,
                  fontSize: 9,
                  fontWeight: 600,
                  transition: 'all 0.15s',
                }}
              >
                {tab.icon}
                <span style={{ lineHeight: 1 }}>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Panel content */}
          <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            {activePanel === 'templates' && <TemplatesPanel />}
            {activePanel === 'photos' && <PhotosPanel />}
            {activePanel === 'backgrounds' && <BackgroundsPanel />}
            {activePanel === 'frames' && <FramesPanel />}
            {activePanel === 'elements' && <ElementsPanel />}
            {activePanel === 'text' && <TextPanel />}
            {activePanel === 'stickers' && <StickersPanel />}
            {activePanel === 'shapes' && <ShapesPanel />}
            {activePanel === 'assistant' && <AssistantPanel />}
            {activePanel === 'layers' && <LayersPanel />}
          </div>
        </div>

        {/* Center Canvas */}
        <div style={{ flex: 1, overflow: 'hidden', position: 'relative' }}>
          <FloatingElementBar />
          <AlbumCanvas stageRef={stageRef} />
        </div>

        {/* Right Sidebar */}
        <div
          style={{
            width: 268,
            flexShrink: 0,
            background: 'var(--bg-panel)',
            borderLeft: '1px solid var(--border-subtle)',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div
            style={{
              padding: '8px 12px',
              borderBottom: '1px solid var(--border-subtle)',
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'var(--text-muted)',
            }}
          >
            Properties
          </div>
          <div style={{ flex: 1, overflowY: 'auto' }}>
            <RightSidebar />
          </div>
        </div>
      </div>

      <PageNavigator />

      {contextMenu && (
        <ContextMenu x={contextMenu.x} y={contextMenu.y} elementId={contextMenu.elementId} />
      )}

      {contextMenu && (
        <div
          style={{ position: 'fixed', inset: 0, zIndex: 1999 }}
          onClick={editorStore.hideContextMenu}
        />
      )}
    </div>
  );
}
