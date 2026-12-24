import React, { useEffect, useRef, useState, useMemo } from 'react';
import { ResearchGapItem } from '../../types';
import { soundFx } from '../../utils/soundFx';
import { RotateCw, Maximize2, Sparkles, Info, Compass, Database } from 'lucide-react';

interface Node3D {
  id: string;
  x: number;
  y: number;
  z: number;
  baseRadius: number;
  label: string;
  category: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  paperTitle: string;
  color: string;
  glowColor: string;
}

interface Edge3D {
  from: Node3D;
  to: Node3D;
  weight: number;
  pulsePhase: number;
}

interface BackgroundParticle {
  x: number;
  y: number;
  z: number;
  radius: number;
  alpha: number;
}

interface KnowledgeGraph3DProps {
  gaps?: ResearchGapItem[];
  onSelectGap?: (gap: ResearchGapItem) => void;
  height?: number;
}

export const KnowledgeGraph3D: React.FC<KnowledgeGraph3DProps> = ({
  gaps = [],
  onSelectGap,
  height = 440,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [selectedNode, setSelectedNode] = useState<Node3D | null>(null);
  const [hoveredNode, setHoveredNode] = useState<Node3D | null>(null);
  const [severityFilter, setSeverityFilter] = useState<string>('all');
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [zoomLevel, setZoomLevel] = useState<number>(1);

  // Camera & Interaction state stored in ref for 60fps render
  const cameraRef = useRef({
    rotX: 0.35,
    rotY: 0.6,
    targetRotX: 0.35,
    targetRotY: 0.6,
    distance: 380,
    targetDistance: 380,
    isDragging: false,
    lastMouseX: 0,
    lastMouseY: 0,
  });

  // Background Starfield Particles
  const bgParticles = useMemo<BackgroundParticle[]>(() => {
    const list: BackgroundParticle[] = [];
    for (let i = 0; i < 90; i++) {
      list.push({
        x: (Math.random() - 0.5) * 600,
        y: (Math.random() - 0.5) * 600,
        z: (Math.random() - 0.5) * 600,
        radius: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.5 + 0.2,
      });
    }
    return list;
  }, []);

  // Prepare 3D Nodes & Edges directly from real uploaded/analyzed gaps
  const { nodes, edges } = useMemo(() => {
    if (!gaps || gaps.length === 0) {
      return { nodes: [], edges: [] };
    }

    const sourceData = gaps.map((g, idx) => {
      const sevLower = (g.severity || 'Medium').toLowerCase();
      return {
        id: g.id || String(idx),
        title: g.title || g.description || `Research Gap #${idx + 1}`,
        category: g.gap_type || 'Research Gap',
        severity: sevLower as any,
        paper: g.paper_title || 'Literature Analysis',
        color:
          sevLower === 'critical'
            ? '#f43f5e'
            : sevLower === 'high'
            ? '#fb923c'
            : sevLower === 'medium'
            ? '#38bdf8'
            : '#34d399',
        glowColor:
          sevLower === 'critical'
            ? 'rgba(244, 63, 94, 0.4)'
            : sevLower === 'high'
            ? 'rgba(251, 146, 60, 0.4)'
            : sevLower === 'medium'
            ? 'rgba(56, 189, 248, 0.4)'
            : 'rgba(52, 211, 153, 0.4)',
      };
    });

    const count = sourceData.length;
    const phi = Math.PI * (3 - Math.sqrt(5));
    const radiusSphere = 145;

    const nodeList: Node3D[] = sourceData.map((item, i) => {
      const y = count === 1 ? 0 : 1 - (i / (count - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = phi * i;

      const x = Math.cos(theta) * radiusAtY;
      const z = Math.sin(theta) * radiusAtY;

      return {
        id: item.id,
        x: x * radiusSphere,
        y: y * radiusSphere,
        z: z * radiusSphere,
        baseRadius: item.severity === 'critical' ? 8 : item.severity === 'high' ? 7 : 6,
        label: item.title,
        category: item.category,
        severity: item.severity as any,
        paperTitle: item.paper,
        color: item.color,
        glowColor: item.glowColor,
      };
    });

    const edgeList: Edge3D[] = [];
    for (let i = 0; i < nodeList.length; i++) {
      for (let j = i + 1; j < nodeList.length; j++) {
        const dx = nodeList[i].x - nodeList[j].x;
        const dy = nodeList[i].y - nodeList[j].y;
        const dz = nodeList[i].z - nodeList[j].z;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < 200 || (nodeList[i].category === nodeList[j].category && dist < 250)) {
          edgeList.push({
            from: nodeList[i],
            to: nodeList[j],
            weight: 1 - dist / 250,
            pulsePhase: Math.random() * Math.PI * 2,
          });
        }
      }
    }

    return { nodes: nodeList, edges: edgeList };
  }, [gaps]);

  // Main 60fps 3D Canvas Render Engine
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let frameTime = 0;
    const cam = cameraRef.current;

    const resize = () => {
      if (!canvas || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      canvas.width = rect.width * (window.devicePixelRatio || 1);
      canvas.height = height * (window.devicePixelRatio || 1);
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${height}px`;
    };
    resize();
    window.addEventListener('resize', resize);

    const filteredNodes = nodes.filter(
      (n) => severityFilter === 'all' || n.severity === severityFilter
    );

    let projectedNodes: { node: Node3D; px: number; py: number; scale: number; z: number }[] = [];

    const render = () => {
      frameTime += 0.016;
      const w = canvas.width;
      const h = canvas.height;
      const dpr = window.devicePixelRatio || 1;
      const cx = w / 2;
      const cy = h / 2;

      ctx.clearRect(0, 0, w, h);

      // Deep space radial backdrop gradient
      const bgGrad = ctx.createRadialGradient(cx, cy, 50 * dpr, cx, cy, w * 0.7);
      bgGrad.addColorStop(0, '#0c162d');
      bgGrad.addColorStop(0.6, '#070d1a');
      bgGrad.addColorStop(1, '#040810');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      if (autoRotate && !cam.isDragging) {
        cam.targetRotY += 0.004;
      }

      cam.rotX += (cam.targetRotX - cam.rotX) * 0.1;
      cam.rotY += (cam.targetRotY - cam.rotY) * 0.1;
      cam.distance += (cam.targetDistance - cam.distance) * 0.1;

      const cosX = Math.cos(cam.rotX);
      const sinX = Math.sin(cam.rotX);
      const cosY = Math.cos(cam.rotY);
      const sinY = Math.sin(cam.rotY);

      // Render Starfield Background Particles
      for (const p of bgParticles) {
        const x1 = p.x * cosY + p.z * sinY;
        const z1 = -p.x * sinY + p.z * cosY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;
        const depth = z2 + cam.distance;
        if (depth <= 10) continue;
        const scale = (400 * zoomLevel) / depth;
        const px = cx + x1 * scale * dpr;
        const py = cy + y2 * scale * dpr;

        ctx.beginPath();
        ctx.arc(px, py, p.radius * scale * dpr, 0, Math.PI * 2);
        ctx.fillStyle = '#60a5fa';
        ctx.globalAlpha = p.alpha * Math.min(1, scale);
        ctx.fill();
      }

      projectedNodes = [];

      // Project Nodes
      for (const node of filteredNodes) {
        const x1 = node.x * cosY + node.z * sinY;
        const z1 = -node.x * sinY + node.z * cosY;
        const y2 = node.y * cosX - z1 * sinX;
        const z2 = node.y * sinX + z1 * cosX;

        const fov = 400 * zoomLevel;
        const depth = z2 + cam.distance;
        if (depth <= 20) continue;

        const scale = fov / depth;
        const px = cx + x1 * scale * dpr;
        const py = cy + y2 * scale * dpr;

        projectedNodes.push({ node, px, py, scale, z: z2 });
      }

      projectedNodes.sort((a, b) => a.z - b.z);

      // Render Constellation Edges
      for (const edge of edges) {
        const p1 = projectedNodes.find((p) => p.node.id === edge.from.id);
        const p2 = projectedNodes.find((p) => p.node.id === edge.to.id);
        if (!p1 || !p2) continue;

        const isConnectedToHovered =
          hoveredNode && (p1.node.id === hoveredNode.id || p2.node.id === hoveredNode.id);

        ctx.beginPath();
        ctx.moveTo(p1.px, p1.py);
        ctx.lineTo(p2.px, p2.py);
        ctx.strokeStyle = isConnectedToHovered ? '#60a5fa' : '#2563eb';
        ctx.lineWidth = (isConnectedToHovered ? 2.5 : 0.9) * Math.min(p1.scale, p2.scale) * dpr;
        ctx.globalAlpha = isConnectedToHovered ? 0.85 : 0.28 * edge.weight;
        ctx.stroke();

        const pulseProgress = ((frameTime * 0.8 + edge.pulsePhase) % 1);
        const pulseX = p1.px + (p2.px - p1.px) * pulseProgress;
        const pulseY = p1.py + (p2.py - p1.py) * pulseProgress;

        ctx.beginPath();
        ctx.arc(pulseX, pulseY, 2.5 * Math.min(p1.scale, p2.scale) * dpr, 0, Math.PI * 2);
        ctx.fillStyle = '#38bdf8';
        ctx.globalAlpha = isConnectedToHovered ? 0.9 : 0.5 * edge.weight;
        ctx.fill();
      }

      // Render 3D Nodes
      for (const item of projectedNodes) {
        const { node, px, py, scale } = item;
        const isHovered = hoveredNode?.id === node.id;
        const isSelected = selectedNode?.id === node.id;
        const nodeRadius = node.baseRadius * scale * dpr * (isHovered || isSelected ? 1.45 : 1.0);

        const pulse = Math.sin(frameTime * 3 + node.x) * 3 * dpr;
        ctx.beginPath();
        ctx.arc(px, py, nodeRadius * 2.2 + pulse, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.globalAlpha = isHovered || isSelected ? 0.45 : 0.16;
        ctx.fill();

        const radGrad = ctx.createRadialGradient(
          px - nodeRadius * 0.3,
          py - nodeRadius * 0.3,
          nodeRadius * 0.1,
          px,
          py,
          nodeRadius
        );
        radGrad.addColorStop(0, '#ffffff');
        radGrad.addColorStop(0.4, node.color);
        radGrad.addColorStop(1, '#091122');

        ctx.beginPath();
        ctx.arc(px, py, nodeRadius, 0, Math.PI * 2);
        ctx.fillStyle = radGrad;
        ctx.globalAlpha = 0.95;
        ctx.shadowBlur = (isHovered ? 18 : 10) * scale;
        ctx.shadowColor = node.color;
        ctx.fill();
        ctx.shadowBlur = 0;

        if (isHovered || isSelected || scale > 1.0) {
          ctx.font = `bold ${Math.max(10, Math.round(11 * scale * dpr))}px Inter, sans-serif`;
          ctx.fillStyle = '#ffffff';
          ctx.globalAlpha = 0.95;
          ctx.textAlign = 'center';
          const shortLabel = node.label.length > 28 ? node.label.slice(0, 26) + '...' : node.label;

          const textWidth = ctx.measureText(shortLabel).width;
          ctx.fillStyle = 'rgba(7, 13, 27, 0.85)';
          ctx.beginPath();
          ctx.roundRect(
            px - textWidth / 2 - 6,
            py + nodeRadius + 6 * dpr,
            textWidth + 12,
            18 * dpr,
            6 * dpr
          );
          ctx.fill();
          ctx.strokeStyle = node.color;
          ctx.lineWidth = 1 * dpr;
          ctx.stroke();

          ctx.fillStyle = '#ffffff';
          ctx.fillText(shortLabel, px, py + nodeRadius + 19 * dpr);
        }
      }

      ctx.globalAlpha = 1.0;
      animId = requestAnimationFrame(render);
    };

    render();

    const onMouseDown = (e: MouseEvent) => {
      cam.isDragging = true;
      cam.lastMouseX = e.clientX;
      cam.lastMouseY = e.clientY;
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mouseX = (e.clientX - rect.left) * (window.devicePixelRatio || 1);
      const mouseY = (e.clientY - rect.top) * (window.devicePixelRatio || 1);

      if (cam.isDragging) {
        const deltaX = e.clientX - cam.lastMouseX;
        const deltaY = e.clientY - cam.lastMouseY;
        cam.targetRotY += deltaX * 0.008;
        cam.targetRotX += deltaY * 0.008;
        cam.targetRotX = Math.max(-Math.PI / 2.2, Math.min(Math.PI / 2.2, cam.targetRotX));
        cam.lastMouseX = e.clientX;
        cam.lastMouseY = e.clientY;
      } else {
        let found: Node3D | null = null;
        for (const item of projectedNodes) {
          const dx = item.px - mouseX;
          const dy = item.py - mouseY;
          const hitRadius = item.node.baseRadius * item.scale * (window.devicePixelRatio || 1) * 2.2;
          if (dx * dx + dy * dy < hitRadius * hitRadius) {
            found = item.node;
            break;
          }
        }
        if (found !== hoveredNode) {
          if (found) soundFx.playHover();
          setHoveredNode(found);
          canvas.style.cursor = found ? 'pointer' : 'grab';
        }
      }
    };

    const onMouseUp = () => {
      cam.isDragging = false;
      canvas.style.cursor = hoveredNode ? 'pointer' : 'grab';
    };

    const onClick = () => {
      if (hoveredNode) {
        soundFx.playSuccess();
        setSelectedNode(hoveredNode);
        const originalGap = gaps.find((g) => g.id === hoveredNode.id);
        if (originalGap && onSelectGap) {
          onSelectGap(originalGap);
        }
      }
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const zoomDelta = e.deltaY * -0.001;
      setZoomLevel((prev) => Math.max(0.6, Math.min(2.4, prev + zoomDelta)));
    };

    canvas.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    canvas.addEventListener('click', onClick);
    canvas.addEventListener('wheel', onWheel, { passive: false });

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      canvas.removeEventListener('click', onClick);
      canvas.removeEventListener('wheel', onWheel);
    };
  }, [nodes, edges, severityFilter, autoRotate, zoomLevel, hoveredNode, selectedNode, height, gaps, onSelectGap, bgParticles]);

  const resetCamera = () => {
    soundFx.playClick();
    cameraRef.current.targetRotX = 0.35;
    cameraRef.current.targetRotY = 0.6;
    cameraRef.current.targetDistance = 380;
    setZoomLevel(1);
  };

  return (
    <div
      ref={containerRef}
      className="relative rounded-3xl border border-blue-500/30 bg-academic-950/90 overflow-hidden shadow-2xl backdrop-blur-xl group"
      style={{ minHeight: height }}
    >
      {/* HUD Header Toolbar */}
      <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-3 pointer-events-none">
        <div className="flex items-center space-x-2 bg-academic-900/90 backdrop-blur-md px-3.5 py-1.5 rounded-2xl border border-white/10 pointer-events-auto shadow-md">
          <Sparkles className="w-4 h-4 text-blue-400 animate-pulse" />
          <span className="text-xs font-serif font-bold text-white tracking-wide">
            3D Knowledge & Citation Constellation
          </span>
          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-blue-500/15 border border-blue-500/30 text-blue-300">
            {nodes.length} Nodes
          </span>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-2 pointer-events-auto">
          {/* Severity Filter Pills */}
          <div className="flex items-center bg-academic-900/90 backdrop-blur-md p-1 rounded-2xl border border-white/10 shadow-md text-[11px]">
            {['all', 'critical', 'high', 'medium'].map((sev) => (
              <button
                key={sev}
                onClick={() => {
                  soundFx.playClick();
                  setSeverityFilter(sev);
                }}
                className={`px-2.5 py-1 rounded-xl font-bold capitalize transition-all ${
                  severityFilter === sev
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {sev}
              </button>
            ))}
          </div>

          {/* Auto-Rotate Toggle */}
          <button
            onClick={() => {
              soundFx.playClick();
              setAutoRotate(!autoRotate);
            }}
            className={`p-2 rounded-xl border border-white/10 bg-academic-900/90 backdrop-blur-md transition-all ${
              autoRotate ? 'text-blue-400 border-blue-500/40' : 'text-slate-300 hover:text-white'
            }`}
            title={autoRotate ? 'Pause 3D Orbit' : 'Resume 3D Orbit'}
          >
            <RotateCw className={`w-3.5 h-3.5 ${autoRotate ? 'animate-spin' : ''}`} style={{ animationDuration: '6s' }} />
          </button>

          {/* Reset Camera */}
          <button
            onClick={resetCamera}
            className="p-2 rounded-xl bg-academic-900/90 border border-white/10 text-slate-300 hover:text-white backdrop-blur-md shadow-md"
            title="Reset View"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Empty State Overlay when no papers/gaps uploaded */}
      {nodes.length === 0 && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center p-6 bg-academic-950/60 backdrop-blur-sm pointer-events-none">
          <Database className="w-10 h-10 text-blue-400/80 mb-3 animate-pulse" />
          <h4 className="text-sm font-bold text-white">No Research Gap Nodes Mapped</h4>
          <p className="text-xs text-slate-300 max-w-sm mt-1 leading-relaxed">
            Upload your scientific papers or query literature to extract problem statements and populate the 3D knowledge constellation.
          </p>
        </div>
      )}

      {/* Interactive 3D Canvas */}
      <canvas ref={canvasRef} className="block w-full cursor-grab active:cursor-grabbing" />

      {/* Floating Interactive Tooltip */}
      {hoveredNode && (
        <div
          className="absolute bottom-4 left-4 max-w-sm p-4 rounded-2xl bg-academic-900/95 border border-blue-500/40 backdrop-blur-xl shadow-2xl z-20 pointer-events-none animate-in fade-in zoom-in-95 duration-150"
        >
          <div className="flex items-center space-x-2 mb-1.5">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: hoveredNode.color }}
            />
            <span className="text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded-md text-white" style={{ backgroundColor: hoveredNode.color }}>
              {hoveredNode.severity} Gap
            </span>
            <span className="text-[11px] text-slate-300 font-medium">{hoveredNode.category}</span>
          </div>
          <h4 className="text-xs font-bold text-white line-clamp-2 leading-relaxed">
            {hoveredNode.label}
          </h4>
          <p className="text-[10px] text-blue-400 mt-1.5 flex items-center">
            <Info className="w-3 h-3 mr-1" />
            {hoveredNode.paperTitle}
          </p>
        </div>
      )}

      {/* Drag & Orbit Hint */}
      {nodes.length > 0 && (
        <div className="absolute bottom-4 right-4 z-10 pointer-events-none text-[10px] text-slate-300 bg-academic-950/90 backdrop-blur-sm px-3 py-1 rounded-full border border-white/10 shadow-md">
          Click + Drag to rotate 3D • Scroll to zoom
        </div>
      )}
    </div>
  );
};
