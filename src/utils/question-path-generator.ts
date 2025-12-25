import type { PathSegment, Point, PhysicsQuestion } from "@/types/physics";
import { metersToPixels, GROUND_Y } from "./physics-constants";

// Generate path segments from a physics question
export function generatePathFromQuestion(question: PhysicsQuestion, canvasWidth: number): PathSegment[] {
  const { parameters } = question;
  const segments: PathSegment[] = [];
  
  const startX = 100; // Start from left side
  let currentX = startX;
  let currentY = 50; // Start near top

  switch (parameters.type) {
    case "ramp-velocity": {
      // Simple ramp going down
      const rampHeightPx = metersToPixels(parameters.rampHeight || 10);
      const rampAngle = parameters.rampAngle || 60;
      const rampLength = rampHeightPx / Math.sin((rampAngle * Math.PI) / 180);
      const rampWidth = rampLength * Math.cos((rampAngle * Math.PI) / 180);
      
      segments.push({
        type: "line",
        points: [
          { x: currentX, y: currentY },
          { x: currentX + rampWidth, y: currentY + rampHeightPx }
        ]
      });
      
      // Add flat ground after ramp
      currentX += rampWidth;
      currentY += rampHeightPx;
      segments.push({
        type: "line",
        points: [
          { x: currentX, y: currentY },
          { x: currentX + 200, y: currentY }
        ]
      });
      break;
    }

    case "projectile-time": {
      // Flat surface then drop
      const dropHeightPx = metersToPixels(parameters.dropHeight || 10);
      const platformY = GROUND_Y - dropHeightPx;
      
      segments.push({
        type: "line",
        points: [
          { x: currentX, y: platformY },
          { x: currentX + 300, y: platformY }
        ]
      });
      break;
    }

    case "full-path": {
      // Ramp + flat + drop
      const rampHeightPx = metersToPixels(parameters.rampHeight || 7.5);
      const rampAngle = parameters.rampAngle || 65;
      const rampLength = rampHeightPx / Math.sin((rampAngle * Math.PI) / 180);
      const rampWidth = rampLength * Math.cos((rampAngle * Math.PI) / 180);
      const flatDistPx = metersToPixels(parameters.flatDistance || 5);
      const dropHeightPx = metersToPixels(parameters.dropHeight || 5);
      
      // Calculate platform height so drop ends at ground
      const platformY = GROUND_Y - dropHeightPx;
      const rampStartY = platformY - rampHeightPx;
      
      // Ramp
      segments.push({
        type: "line",
        points: [
          { x: currentX, y: rampStartY },
          { x: currentX + rampWidth, y: platformY }
        ]
      });
      
      // Flat section
      currentX += rampWidth;
      segments.push({
        type: "line",
        points: [
          { x: currentX, y: platformY },
          { x: currentX + flatDistPx, y: platformY }
        ]
      });
      break;
    }

    case "projectile-motion": {
      // Just a launch point
      currentY = GROUND_Y - 50;
      segments.push({
        type: "line",
        points: [
          { x: currentX, y: currentY },
          { x: currentX + 50, y: currentY }
        ]
      });
      break;
    }

    case "ramp-uphill": {
      // Ramp down + flat + ramp up
      const rampHeightPx = metersToPixels(parameters.rampHeight || 5);
      const rampAngle = parameters.rampAngle || 60;
      const rampLength = rampHeightPx / Math.sin((rampAngle * Math.PI) / 180);
      const rampWidth = rampLength * Math.cos((rampAngle * Math.PI) / 180);
      const flatDistPx = metersToPixels(parameters.flatDistance || 3);
      const secondAngle = parameters.secondRampAngle || 30;
      const secondRampHeight = metersToPixels(3); // Approximate height
      const secondRampWidth = secondRampHeight / Math.tan((secondAngle * Math.PI) / 180);
      
      const baseY = GROUND_Y - 50;
      const rampStartY = baseY - rampHeightPx;
      
      // Ramp down
      segments.push({
        type: "line",
        points: [
          { x: currentX, y: rampStartY },
          { x: currentX + rampWidth, y: baseY }
        ]
      });
      
      // Flat section
      currentX += rampWidth;
      segments.push({
        type: "line",
        points: [
          { x: currentX, y: baseY },
          { x: currentX + flatDistPx, y: baseY }
        ]
      });
      
      // Ramp up
      currentX += flatDistPx;
      segments.push({
        type: "line",
        points: [
          { x: currentX, y: baseY },
          { x: currentX + secondRampWidth, y: baseY - secondRampHeight }
        ]
      });
      break;
    }

    case "ramp-uphill-complex": {
      // Ramp down + flat + ramp up with specific height
      const rampHeightPx = metersToPixels(parameters.rampHeight || 6);
      const rampAngle = parameters.rampAngle || 60;
      const rampLength = rampHeightPx / Math.sin((rampAngle * Math.PI) / 180);
      const rampWidth = rampLength * Math.cos((rampAngle * Math.PI) / 180);
      const flatDistPx = metersToPixels(parameters.flatDistance || 3);
      const secondAngle = parameters.secondRampAngle || 45;
      const secondRampHeightPx = metersToPixels(parameters.secondRampHeight || 3);
      const secondRampWidth = secondRampHeightPx / Math.tan((secondAngle * Math.PI) / 180);
      
      const baseY = GROUND_Y - 50;
      const rampStartY = baseY - rampHeightPx;
      
      // Ramp down
      segments.push({
        type: "line",
        points: [
          { x: currentX, y: rampStartY },
          { x: currentX + rampWidth, y: baseY }
        ]
      });
      
      // Flat section
      currentX += rampWidth;
      segments.push({
        type: "line",
        points: [
          { x: currentX, y: baseY },
          { x: currentX + flatDistPx, y: baseY }
        ]
      });
      
      // Ramp up
      currentX += flatDistPx;
      segments.push({
        type: "line",
        points: [
          { x: currentX, y: baseY },
          { x: currentX + secondRampWidth, y: baseY - secondRampHeightPx }
        ]
      });
      break;
    }

    case "custom":
    default:
      // No pre-built path for custom questions
      break;
  }

  return segments;
}

// Get the initial velocity settings from a question
export function getQuestionVelocity(question: PhysicsQuestion): { 
  initialVelocity: number; 
  horizontalSpeed: number; 
  verticalSpeed: number;
  speedControlMode: "combined" | "separate";
} {
  const { parameters } = question;
  
  if (parameters.throwAngle) {
    // Projectile motion with angle
    const speed = parameters.initialSpeed || 5;
    const angle = (parameters.throwAngle * Math.PI) / 180;
    return {
      initialVelocity: speed,
      horizontalSpeed: speed * Math.cos(angle),
      verticalSpeed: -speed * Math.sin(angle), // Negative for upward
      speedControlMode: "separate"
    };
  }
  
  return {
    initialVelocity: parameters.initialSpeed || 2,
    horizontalSpeed: parameters.initialSpeed || 2,
    verticalSpeed: 0,
    speedControlMode: "combined"
  };
}
