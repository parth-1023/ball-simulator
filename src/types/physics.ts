// Physics Simulator Type Definitions

export type Point = {
  x: number;
  y: number;
};

export type PathSegment = {
  type: "line" | "curve";
  points: Point[];
};

export type EnergyData = {
  kineticEnergy: number;
  potentialEnergy: number;
  totalEnergy: number;
  energyLoss: number;
};

export type PredictionData = {
  initialTotalEnergy: string;
  finalTotalEnergy: string;
  energyLoss: string;
  efficiency: string;
};

export type PredictionResult = {
  metric: string;
  predicted: number;
  actual: number;
  isCorrect: boolean;
  accuracy: number;
};

export type Bucket = {
  x: number;
  y: number;
  width: number;
  height: number;
  isHit: boolean;
};

export type Measurement = {
  length: number;
  height: number;
  angle: number;
  start: Point;
  end: Point;
};

export type PhysicsCalculation = {
  initialVelocity: number;
  finalVelocityAfterRamp: number;
  timeOnRamp: number;
  accelerationOnRamp: number;
  projectileTime: number;
  maxHeight: number;
  horizontalDistance: number;
  landingVelocity: number;
  totalDistance: number;
};

export type SpeedControlMode = "combined" | "separate";

export type DrawMode = "line" | "curve";

// Physics Question Types
export type PhysicsQuestion = {
  id: number;
  question: string;
  parameters: QuestionParameters;
  askFor: string[];
};

export type QuestionParameters = {
  rampHeight?: number;
  rampAngle?: number;
  initialSpeed?: number;
  flatDistance?: number;
  dropHeight?: number;
  secondRampAngle?: number;
  secondRampHeight?: number;
  throwAngle?: number;
  type: "ramp-velocity" | "projectile-time" | "full-path" | "projectile-motion" | "ramp-uphill" | "custom" | "ramp-uphill-complex";
};
