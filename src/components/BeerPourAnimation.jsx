import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, SkipForward, RotateCcw, Sparkles } from 'lucide-react';
import { sound } from '../utils/soundEffects';
import { HOTEL_INFO } from '../data/hotelInfo';

export default function BeerPourAnimation({ onComplete, tableNumber, isReplay = false }) {
  const [progress, setProgress] = useState(0); // 0 to 100
  const [stage, setStage] = useState('entering'); // entering -> pouring -> foaming -> completed
  const [isMuted, setIsMuted] = useState(false);
  const canvasRef = useRef(null);
  const animFrameRef = useRef(null);
  const startTimeRef = useRef(null);

  // Sound toggle
  const toggleSound = () => {
    const nextState = !isMuted;
    setIsMuted(nextState);
    sound.enabled = !nextState;
  };

  useEffect(() => {
    sound.enabled = !isMuted;

    // Trigger bottle pop sound
    const timer1 = setTimeout(() => {
      sound.playBottlePop();
      setStage('pouring');
      sound.playPourSound(3.6);
    }, 700);

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    // Canvas sizing (High DPI support)
    const width = 540;
    const height = 480;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    // Particle systems
    const bubbles = [];
    for (let i = 0; i < 90; i++) {
      bubbles.push({
        x: 220 + Math.random() * 95,
        y: 200 + Math.random() * 180,
        r: 1 + Math.random() * 2,
        speed: 0.8 + Math.random() * 1.6,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.05 + Math.random() * 0.08,
        opacity: 0.3 + Math.random() * 0.6
      });
    }

    const foamBubbles = [];
    for (let i = 0; i < 40; i++) {
      foamBubbles.push({
        relX: (i / 40) * 105 - 5,
        r: 4 + Math.random() * 8,
        offsetY: (Math.random() - 0.5) * 8,
        color: i % 3 === 0 ? '#FFFFFF' : i % 3 === 1 ? '#FEF3C7' : '#FDE68A'
      });
    }

    // Droplets on glass exterior
    const condensation = [];
    for (let i = 0; i < 18; i++) {
      condensation.push({
        x: 215 + Math.random() * 105,
        y: 210 + Math.random() * 150,
        len: 3 + Math.random() * 9,
        w: 1 + Math.random() * 1.5,
        opacity: 0.3 + Math.random() * 0.4
      });
    }

    const duration = 3600; // 3.6s fill duration
    let wavePhase = 0;

    const render = (timestamp) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const elapsed = timestamp - startTimeRef.current;
      const currentProgress = Math.min(100, Math.max(0, (elapsed / duration) * 100));
      setProgress(Math.floor(currentProgress));

      if (currentProgress >= 100 && stage !== 'completed') {
        setStage('completed');
        sound.playCheers();
      }

      ctx.clearRect(0, 0, width, height);
      wavePhase += 0.12;

      // 1. Draw Wooden Bar Counter with reflective sheen
      const barY = 410;
      const gradBar = ctx.createLinearGradient(0, barY - 20, 0, height);
      gradBar.addColorStop(0, '#1c130c');
      gradBar.addColorStop(0.3, '#2a1a10');
      gradBar.addColorStop(1, '#0f0a07');
      ctx.fillStyle = gradBar;
      ctx.beginPath();
      ctx.ellipse(width / 2, barY + 15, 230, 35, 0, 0, Math.PI * 2);
      ctx.fill();

      // Ambient counter glow reflection under glass
      const reflGrad = ctx.createRadialGradient(270, barY + 5, 10, 270, barY + 5, 110);
      reflGrad.addColorStop(0, 'rgba(245, 158, 11, 0.22)');
      reflGrad.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = reflGrad;
      ctx.beginPath();
      ctx.ellipse(270, barY + 5, 110, 20, 0, 0, Math.PI * 2);
      ctx.fill();

      // Glass Geometry
      // Mouth: x=210 to 330, y=190
      // Base: x=225 to 315, y=385
      const glassTopY = 190;
      const glassBottomY = 385;
      const glassHeight = glassBottomY - glassTopY;
      const liquidLevel = (currentProgress / 100) * (glassHeight * 0.88);
      const liquidSurfaceY = glassBottomY - liquidLevel;
      const foamThickness = currentProgress > 15 ? Math.min(38, ((currentProgress - 15) / 85) * 38) : 0;

      // 2. Draw Back Glass Reflection & Handle
      ctx.save();
      // Mug Handle
      ctx.beginPath();
      ctx.arc(335, 290, 48, -Math.PI * 0.45, Math.PI * 0.45, false);
      ctx.lineWidth = 14;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
      ctx.stroke();
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
      ctx.stroke();

      // Back of Glass Wall
      ctx.beginPath();
      ctx.moveTo(212, glassTopY);
      ctx.lineTo(328, glassTopY);
      ctx.lineTo(316, glassBottomY);
      ctx.quadraticCurveTo(270, glassBottomY + 12, 224, glassBottomY);
      ctx.closePath();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
      ctx.fill();
      ctx.restore();

      // 3. Clip Path for Liquid & Foam inside the Glass
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(213, glassTopY + 2);
      ctx.lineTo(327, glassTopY + 2);
      ctx.lineTo(315, glassBottomY);
      ctx.quadraticCurveTo(270, glassBottomY + 10, 225, glassBottomY);
      ctx.closePath();
      ctx.clip();

      // 4. Draw Rising Golden Beer Liquid
      if (liquidLevel > 0) {
        const beerGrad = ctx.createLinearGradient(0, glassBottomY, 0, liquidSurfaceY);
        beerGrad.addColorStop(0, '#92400e');   // Deep amber base
        beerGrad.addColorStop(0.35, '#b45309'); // Warm caramel
        beerGrad.addColorStop(0.7, '#d97706');  // Amber glow
        beerGrad.addColorStop(0.92, '#f59e0b'); // Golden sparkle
        beerGrad.addColorStop(1, '#fbbf24');   // Bright yellow surface

        ctx.fillStyle = beerGrad;
        ctx.beginPath();
        ctx.moveTo(210, glassBottomY + 15);
        ctx.lineTo(210, liquidSurfaceY);

        // Dynamic Fluid Wave equation
        const waveAmp = currentProgress < 95 ? Math.min(6, (currentProgress / 30) * 4) : 1;
        for (let x = 210; x <= 330; x += 4) {
          const waveY = liquidSurfaceY + Math.sin((x * 0.08) + wavePhase) * waveAmp;
          ctx.lineTo(x, waveY);
        }
        ctx.lineTo(330, glassBottomY + 15);
        ctx.closePath();
        ctx.fill();

        // Internal Rising Effervescence / Micro-bubbles
        bubbles.forEach((b) => {
          if (b.y > liquidSurfaceY && b.y < glassBottomY) {
            b.y -= b.speed;
            b.wobble += b.wobbleSpeed;
            const curX = b.x + Math.sin(b.wobble) * 2.5;

            ctx.fillStyle = `rgba(255, 251, 235, ${b.opacity})`;
            ctx.beginPath();
            ctx.arc(curX, b.y, b.r, 0, Math.PI * 2);
            ctx.fill();
          } else if (b.y <= liquidSurfaceY) {
            // Reset to bottom of liquid
            b.y = glassBottomY - 4;
            b.x = 222 + Math.random() * 95;
          }
        });

        // Golden Liquid Glow Aura
        const liquidGlow = ctx.createRadialGradient(270, liquidSurfaceY + 25, 10, 270, liquidSurfaceY + 25, 60);
        liquidGlow.addColorStop(0, 'rgba(254, 240, 138, 0.25)');
        liquidGlow.addColorStop(1, 'rgba(245, 158, 11, 0)');
        ctx.fillStyle = liquidGlow;
        ctx.fillRect(210, liquidSurfaceY, 120, 80);
      }

      // 5. Dynamic Creamy White Foam Head (Froth)
      if (foamThickness > 0) {
        const foamTopY = liquidSurfaceY - foamThickness;
        const foamGrad = ctx.createLinearGradient(0, foamTopY, 0, liquidSurfaceY + 4);
        foamGrad.addColorStop(0, '#FFFFFF');
        foamGrad.addColorStop(0.35, '#FFFBEB');
        foamGrad.addColorStop(0.7, '#FEF3C7');
        foamGrad.addColorStop(1, '#FDE68A');

        ctx.fillStyle = foamGrad;
        ctx.beginPath();
        ctx.moveTo(210, liquidSurfaceY + 4);
        ctx.lineTo(210, foamTopY);

        // Fluffy foam ripples
        for (let x = 210; x <= 330; x += 6) {
          const foamRippleY = foamTopY + Math.sin(x * 0.1 + wavePhase * 0.5) * 2;
          ctx.lineTo(x, foamRippleY);
        }
        ctx.lineTo(330, liquidSurfaceY + 4);
        ctx.closePath();
        ctx.fill();

        // Foam Bubbles Texture
        foamBubbles.forEach((fb) => {
          const bx = 215 + fb.relX;
          const by = foamTopY + fb.offsetY + 6;
          ctx.fillStyle = fb.color;
          ctx.beginPath();
          ctx.arc(bx, by, fb.r, 0, Math.PI * 2);
          ctx.fill();
        });
      }
      ctx.restore(); // end clip

      // 6. Over-the-rim Foam Droplets (Overflowing delicious froth)
      if (foamThickness > 24) {
        ctx.save();
        ctx.fillStyle = '#FFFFFF';
        // Left rim overflow drip
        ctx.beginPath();
        ctx.moveTo(212, glassTopY + 5);
        ctx.quadraticCurveTo(208, glassTopY + 28, 210, glassTopY + 36);
        ctx.arc(210, glassTopY + 38, 3.5, 0, Math.PI * 2);
        ctx.lineTo(215, glassTopY + 5);
        ctx.closePath();
        ctx.fill();

        // Right rim small froth
        ctx.beginPath();
        ctx.arc(328, glassTopY + 8, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 7. Glass Front Shading, 3D Highlights, and Heavy Base
      ctx.save();
      // Heavy Solid Glass Base
      const baseGrad = ctx.createLinearGradient(0, glassBottomY, 0, glassBottomY + 22);
      baseGrad.addColorStop(0, 'rgba(255, 255, 255, 0.15)');
      baseGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.35)');
      baseGrad.addColorStop(1, 'rgba(255, 255, 255, 0.1)');
      ctx.fillStyle = baseGrad;
      ctx.beginPath();
      ctx.moveTo(224, glassBottomY);
      ctx.lineTo(316, glassBottomY);
      ctx.lineTo(320, glassBottomY + 20);
      ctx.quadraticCurveTo(270, glassBottomY + 28, 220, glassBottomY + 20);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Outer Rim and Side Outlines
      ctx.beginPath();
      ctx.moveTo(212, glassTopY);
      ctx.lineTo(328, glassTopY);
      ctx.lineTo(316, glassBottomY);
      ctx.quadraticCurveTo(270, glassBottomY + 12, 224, glassBottomY);
      ctx.closePath();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Vertical 3D Glass Highlights (Curvature Reflections)
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(224, glassTopY + 10);
      ctx.lineTo(230, glassBottomY - 10);
      ctx.stroke();

      ctx.lineWidth = 1.5;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
      ctx.beginPath();
      ctx.moveTo(316, glassTopY + 15);
      ctx.lineTo(310, glassBottomY - 15);
      ctx.stroke();

      // Condensation Droplets running on chilled glass exterior
      condensation.forEach((c) => {
        ctx.fillStyle = `rgba(255, 255, 255, ${c.opacity})`;
        ctx.beginPath();
        ctx.ellipse(c.x, c.y, c.w, c.len, 0, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();

      // 8. Pouring Stream (From bottle mouth into glass)
      const isPouring = currentProgress > 2 && currentProgress < 98;
      if (isPouring) {
        ctx.save();
        const streamStartX = 188;
        const streamStartY = 138;
        const targetX = 268;
        const targetY = Math.max(glassTopY + 10, liquidSurfaceY);

        // Stream gradient
        const streamGrad = ctx.createLinearGradient(streamStartX, streamStartY, targetX, targetY);
        streamGrad.addColorStop(0, '#fef08a');
        streamGrad.addColorStop(0.3, '#f59e0b');
        streamGrad.addColorStop(0.7, '#d97706');
        streamGrad.addColorStop(1, '#b45309');

        // Outer Amber Fluid Stream
        ctx.beginPath();
        ctx.moveTo(streamStartX - 6, streamStartY);
        ctx.quadraticCurveTo(220, 160, targetX - 5, targetY);
        ctx.lineTo(targetX + 5, targetY);
        ctx.quadraticCurveTo(230, 160, streamStartX + 6, streamStartY);
        ctx.closePath();
        ctx.fillStyle = streamGrad;
        ctx.shadowColor = 'rgba(245, 158, 11, 0.8)';
        ctx.shadowBlur = 12;
        ctx.fill();

        // Inner Bright Core
        ctx.beginPath();
        ctx.moveTo(streamStartX, streamStartY);
        ctx.quadraticCurveTo(225, 160, targetX, targetY);
        ctx.lineWidth = 4;
        ctx.strokeStyle = '#FFFFFF';
        ctx.shadowBlur = 6;
        ctx.stroke();

        // Splash Droplets at impact site
        for (let s = 0; s < 5; s++) {
          const spX = targetX + (Math.sin(wavePhase * 3 + s) * 16);
          const spY = targetY - (Math.abs(Math.cos(wavePhase * 2 + s)) * 14) - 2;
          ctx.fillStyle = s % 2 === 0 ? '#FFFFFF' : '#FDE047';
          ctx.beginPath();
          ctx.arc(spX, spY, 1.5 + (s % 2), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // 9. Beer Bottle (Realistic 3D Tilt & Metallic Gold Label)
      ctx.save();
      // Calculate Bottle Tilt Angle & Position
      let bottleAngle = -10; // degrees
      let bottleTransX = 140;
      let bottleTransY = 160;

      if (currentProgress < 12) {
        // Entering stage
        const enterFraction = currentProgress / 12;
        bottleAngle = -10 - (enterFraction * 52); // tilts to -62 deg
        bottleTransX = 100 + enterFraction * 40;
      } else if (currentProgress <= 90) {
        // Pouring state
        bottleAngle = -62 + Math.sin(wavePhase * 0.4) * 1.5;
        bottleTransX = 140;
      } else {
        // Retracting after fill
        const exitFraction = (currentProgress - 90) / 10;
        bottleAngle = -62 + (exitFraction * 35);
        bottleTransX = 140 + (exitFraction * 40);
        bottleTransY = 160 - (exitFraction * 30);
      }

      // Rotate around the bottle mouth pivot point
      ctx.translate(bottleTransX, bottleTransY);
      ctx.rotate((bottleAngle * Math.PI) / 180);

      // Bottle Shadow
      ctx.shadowColor = 'rgba(0,0,0,0.45)';
      ctx.shadowBlur = 16;
      ctx.shadowOffsetX = 8;
      ctx.shadowOffsetY = 12;

      // Draw Realistic Amber/Green Glass Bottle Body
      const bWidth = 64;
      const bBodyLen = 140;
      const bNeckLen = 70;

      // Bottle Body Gradient (Cylindrical Lighting)
      const bGlassGrad = ctx.createLinearGradient(0, 0, bWidth, 0);
      bGlassGrad.addColorStop(0, '#042f2e');   // Dark shaded edge
      bGlassGrad.addColorStop(0.2, '#065f46'); // Deep emerald
      bGlassGrad.addColorStop(0.5, '#10b981'); // Gloss specular
      bGlassGrad.addColorStop(0.8, '#047857'); // Reflected green
      bGlassGrad.addColorStop(1, '#022c22');   // Far dark shadow

      // Draw Bottle silhouette
      ctx.fillStyle = bGlassGrad;
      ctx.beginPath();
      // Mouth lip
      ctx.rect(bWidth * 0.38, -bNeckLen - 15, bWidth * 0.24, 8);
      ctx.fill();

      // Neck
      ctx.beginPath();
      ctx.moveTo(bWidth * 0.36, -bNeckLen - 7);
      ctx.lineTo(bWidth * 0.64, -bNeckLen - 7);
      ctx.lineTo(bWidth * 0.72, -15);
      // Shoulder curve
      ctx.quadraticCurveTo(bWidth, 0, bWidth, 20);
      // Main Body
      ctx.lineTo(bWidth, bBodyLen);
      ctx.quadraticCurveTo(bWidth * 0.5, bBodyLen + 10, 0, bBodyLen);
      ctx.lineTo(0, 20);
      ctx.quadraticCurveTo(0, 0, bWidth * 0.28, -15);
      ctx.closePath();
      ctx.fill();

      // Gold Foil Neck Ring
      const foilGrad = ctx.createLinearGradient(0, 0, bWidth, 0);
      foilGrad.addColorStop(0, '#b45309');
      foilGrad.addColorStop(0.5, '#fde047');
      foilGrad.addColorStop(1, '#78350f');
      ctx.fillStyle = foilGrad;
      ctx.fillRect(bWidth * 0.35, -bNeckLen, bWidth * 0.3, 16);

      // Gold Crest Body Label
      ctx.fillStyle = '#1c1917';
      ctx.fillRect(4, 30, bWidth - 8, 70);
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(6, 32, bWidth - 12, 66);

      // Brand Typography on Label
      ctx.fillStyle = '#fbbf24';
      ctx.font = 'bold 7px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('HOTEL', bWidth / 2, 48);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 8.5px serif';
      ctx.fillText('JAYDEEP', bWidth / 2, 60);
      ctx.fillStyle = '#d97706';
      ctx.font = '6px sans-serif';
      ctx.fillText('BEER BAR', bWidth / 2, 70);
      ctx.fillStyle = '#9ca3af';
      ctx.font = '5px sans-serif';
      ctx.fillText('RAHATA', bWidth / 2, 86);

      // Specular Glass Reflection on Bottle
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = 'rgba(255,255,255,0.45)';
      ctx.beginPath();
      ctx.moveTo(10, 25);
      ctx.lineTo(10, bBodyLen - 10);
      ctx.stroke();

      ctx.restore();

      // Request next frame
      if (currentProgress < 100) {
        animFrameRef.current = requestAnimationFrame(render);
      }
    };

    animFrameRef.current = requestAnimationFrame(render);

    return () => {
      clearTimeout(timer1);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isReplay]);

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-radial from-[#1e1b18] via-[#0e0f14] to-[#07070a] text-white select-none px-4">
      {/* Ambient Lighting & Atmospheric Tavern Atmosphere */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(245,158,11,0.20)_0%,transparent_60%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(180,83,9,0.18)_0%,transparent_75%)] pointer-events-none" />

      {/* Floating Sparkles & Effervescent Particles in Ambient Light */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(18)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-amber-400/40 blur-[1px] animate-pulse"
            style={{
              width: `${(i % 3) * 2 + 3}px`,
              height: `${(i % 3) * 2 + 3}px`,
              left: `${(i * 17) % 100}%`,
              top: `${(i * 23) % 100}%`,
              animationDuration: `${2 + (i % 4)}s`,
              animationDelay: `${i * 0.2}s`,
            }}
          />
        ))}
      </div>

      {/* Top Controls: Table Pill, Sound, Skip */}
      <div className="absolute top-5 left-0 right-0 max-w-4xl mx-auto px-6 flex items-center justify-between z-30">
        <div className="flex items-center gap-2 bg-black/50 backdrop-blur-md px-4 py-1.5 rounded-full border border-amber-500/30 text-xs text-amber-200 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>{tableNumber ? `Table #${tableNumber} Seated` : 'Hotel Jaydeep Guest'}</span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleSound}
            aria-label="Toggle Sound"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur border border-amber-500/30 text-amber-300 text-xs transition active:scale-95 shadow-md"
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-zinc-400" /> : <Volume2 className="w-4 h-4 text-amber-300" />}
            <span className="hidden sm:inline">{isMuted ? 'Muted' : 'Sound ON'}</span>
          </button>

          <button
            onClick={onComplete}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-400/30 text-xs font-semibold tracking-wide transition active:scale-95 group shadow-md"
          >
            <span>Skip Intro</span>
            <SkipForward className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>

      {/* Main Physics-Based Fluid Animation Canvas */}
      <div className="relative w-full max-w-xl h-[440px] flex items-center justify-center">
        <canvas
          ref={canvasRef}
          style={{ width: '540px', height: '480px' }}
          className="max-w-full max-h-full drop-shadow-2xl"
        />

        {/* Progress Bar under glass during pouring */}
        {stage !== 'completed' && (
          <div className="absolute bottom-2 w-64 bg-black/60 rounded-full h-2 overflow-hidden border border-amber-500/30 p-0.5 shadow-lg">
            <div
              className="h-full bg-gradient-to-r from-amber-600 via-amber-400 to-yellow-300 rounded-full transition-all duration-150"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}
      </div>

      {/* Brand Title & Call to Action Cards (Cinematic Reveal) */}
      <div className="relative text-center mt-2 z-20 max-w-xl mx-auto flex flex-col items-center">
        {/* Glow Hotel Crest / Stars */}
        <div className="flex items-center justify-center gap-2 mb-2 text-amber-400">
          <Sparkles className="w-4 h-4 animate-spin text-amber-300" style={{ animationDuration: '6s' }} />
          <span className="text-xs tracking-[0.3em] uppercase font-semibold text-amber-300/90">
            Welcome to Premium Dining & Lounge
          </span>
          <Sparkles className="w-4 h-4 animate-spin text-amber-300" style={{ animationDuration: '6s' }} />
        </div>

        {/* Hotel Jaydeep Grand Title */}
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-wider font-serif-title text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500 drop-shadow-md">
          {HOTEL_INFO.name}
        </h1>

        {/* Tagline */}
        <p className="text-amber-100/90 text-sm sm:text-base tracking-widest uppercase font-medium mt-1">
          {HOTEL_INFO.tagline}
        </p>

        {/* Owner & Location Details Badge */}
        <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-zinc-400">
          <span>Prop. <strong className="text-amber-300 font-semibold">{HOTEL_INFO.owner}</strong></span>
          <span className="text-zinc-600">•</span>
          <span>📞 {HOTEL_INFO.phoneDisplay}</span>
          <span className="text-zinc-600">•</span>
          <span>{HOTEL_INFO.address.village}, {HOTEL_INFO.address.area} (Rahata)</span>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={onComplete}
            className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-stone-950 font-bold text-base tracking-wide shadow-xl shadow-amber-500/25 transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-3 group"
          >
            <span>🍺 Enter Menu & Order Now</span>
            <span className="bg-black/15 text-black px-2 py-0.5 rounded text-xs font-semibold group-hover:translate-x-1 transition-transform">
              Table #{tableNumber || '1'}
            </span>
          </button>

          <button
            onClick={() => {
              setProgress(0);
              setStage('entering');
              startTimeRef.current = null;
            }}
            className="px-4 py-3 rounded-xl bg-zinc-900/80 hover:bg-zinc-800 text-zinc-300 border border-zinc-700/80 text-xs font-medium transition flex items-center gap-2 shadow-md"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Replay Pour</span>
          </button>
        </div>
      </div>
    </div>
  );
}
