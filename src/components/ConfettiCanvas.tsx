import { useEffect, useRef, forwardRef, useImperativeHandle } from 'react';
import { ConfettiSystem } from '../utils/particles';
import { getColorsByPalette, ColorPaletteName } from '../utils/colors';

export interface ConfettiCanvasRef {
  burst: (x?: number, y?: number) => void;
  clear: () => void;
}

export interface ConfettiCanvasProps {
  colorPalette?: ColorPaletteName;
  particleCount?: number;
  spread?: number;
  speed?: number;
  gravity?: number;
}

export const ConfettiCanvas = forwardRef<ConfettiCanvasRef, ConfettiCanvasProps>(
  (
    {
      colorPalette = 'rainbow',
      particleCount = 200,
      spread = 1.5,
      speed = 1,
      gravity = 0.4,
    },
    ref
  ) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const systemRef = useRef<ConfettiSystem | null>(null);

    // Initialize confetti system
    useEffect(() => {
      if (!canvasRef.current) return;

      const system = new ConfettiSystem(canvasRef.current);
      systemRef.current = system;

      return () => {
        system.destroy();
      };
    }, []);

    // Update system configuration when props change
    useEffect(() => {
      if (systemRef.current) {
        systemRef.current.particleCount = particleCount;
        systemRef.current.spread = spread;
        systemRef.current.speed = speed;
        systemRef.current.gravity = gravity;
      }
    }, [particleCount, spread, speed, gravity]);

    // Expose burst and clear methods to parent
    useImperativeHandle(ref, () => ({
      burst: (x?: number, y?: number) => {
        if (systemRef.current) {
          const colors = getColorsByPalette(colorPalette);
          systemRef.current.burst(colors, x, y);
        }
      },
      clear: () => {
        if (systemRef.current) {
          systemRef.current.clear();
        }
      },
    }));

    return (
      <canvas
        ref={canvasRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          pointerEvents: 'none',
          zIndex: 9999,
        }}
      />
    );
  }
);

ConfettiCanvas.displayName = 'ConfettiCanvas';
