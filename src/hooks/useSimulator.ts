import { useState, useRef, useEffect, useCallback } from "react";
import type {
  Point,
  PathSegment,
  Bucket,
  Measurement,
  EnergyData,
  PredictionData,
  PredictionResult,
  PhysicsCalculation,
  DrawMode,
  SpeedControlMode,
  PhysicsQuestion,
} from "@/types/physics";
import {
  BALL_RADIUS,
  GRAVITY,
  GROUND_Y,
  BUCKET_WIDTH,
  BUCKET_HEIGHT,
  pixelsToMeters,
} from "@/utils/physics-constants";
import {
  calculateMeasurement,
  calculateEnergy,
  calculatePhysics,
  calculatePredictionAccuracy,
  isPredictionCorrect,
  checkBucketHit,
  getPathPoints,
  getCollisionPoint,
} from "@/utils/physics-calculations";
import {
  generatePathFromQuestion,
  getQuestionVelocity,
} from "@/utils/question-path-generator";
import {
  drawBackground,
  drawBucket,
  drawBall,
  drawPath,
  drawCurrentPoints,
  drawMeasurements,
} from "@/utils/canvas-drawing";

const initialPredictions: PredictionData = {
  initialTotalEnergy: "",
  finalTotalEnergy: "",
  energyLoss: "",
  efficiency: "",
};

const initialEnergyData: EnergyData = {
  kineticEnergy: 0,
  potentialEnergy: 0,
  totalEnergy: 0,
  energyLoss: 0,
};

export function useSimulator() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);
  const initialEnergyRef = useRef<number>(0);

  // Path state
  const [path, setPath] = useState<PathSegment[]>([]);
  const [currentPoints, setCurrentPoints] = useState<Point[]>([]);
  const [drawMode, setDrawMode] = useState<DrawMode>("line");

  // Animation state
  const [isAnimating, setIsAnimating] = useState(false);

  // Speed controls
  const [friction, setFriction] = useState(0.005);
  const [initialVelocity, setInitialVelocity] = useState(2);
  const [horizontalSpeed, setHorizontalSpeed] = useState(2);
  const [verticalSpeed, setVerticalSpeed] = useState(0);
  const [speedControlMode, setSpeedControlMode] = useState<SpeedControlMode>("combined");

  // Bucket state
  const [bucket, setBucket] = useState<Bucket | null>(null);
  const [bucketPlacementMode, setBucketPlacementMode] = useState(false);
  const [showBucketResult, setShowBucketResult] = useState(false);
  const [bucketHit, setBucketHit] = useState(false);

  // Measurements
  const [measurements, setMeasurements] = useState<Measurement[]>([]);
  const [showMeasurements, setShowMeasurements] = useState(true);
  const [physicsCalculations, setPhysicsCalculations] = useState<PhysicsCalculation | null>(null);
  const [bucketDistance, setBucketDistance] = useState<number>(0);
  const [finalLandingPoint, setFinalLandingPoint] = useState<Point | null>(null);

  // Energy state
  const [energyData, setEnergyData] = useState<EnergyData>(initialEnergyData);
  const [finalEnergyData, setFinalEnergyData] = useState<EnergyData | null>(null);

  // Predictions
  const [predictions, setPredictions] = useState<PredictionData>(initialPredictions);
  const [predictionResults, setPredictionResults] = useState<PredictionResult[]>([]);
  const [showPredictions, setShowPredictions] = useState(false);
  const [showResultsModal, setShowResultsModal] = useState(false);

  // Selected question
  const [selectedQuestion, setSelectedQuestion] = useState<PhysicsQuestion | null>(null);

  // Update measurements when path changes
  useEffect(() => {
    const newMeasurements: Measurement[] = [];
    path.forEach((segment) => {
      for (let i = 0; i < segment.points.length - 1; i++) {
        const measurement = calculateMeasurement(segment.points[i], segment.points[i + 1]);
        newMeasurements.push(measurement);
      }
    });
    setMeasurements(newMeasurements);
  }, [path]);

  // Calculate bucket distance
  useEffect(() => {
    if (bucket && path.length > 0) {
      const startPoint = path[0].points[0];
      if (startPoint) {
        const distance = Math.sqrt(
          Math.pow(bucket.x - startPoint.x, 2) + Math.pow(bucket.y - startPoint.y, 2)
        );
        setBucketDistance(pixelsToMeters(distance));
      }
    }
  }, [bucket, path]);

  // Update physics calculations
  useEffect(() => {
    const calculations = calculatePhysics(
      path,
      speedControlMode,
      initialVelocity,
      horizontalSpeed,
      verticalSpeed
    );
    setPhysicsCalculations(calculations);
  }, [path, initialVelocity, horizontalSpeed, verticalSpeed, speedControlMode]);

  // Sync velocities
  useEffect(() => {
    if (speedControlMode === "combined") {
      setHorizontalSpeed(initialVelocity);
      setVerticalSpeed(0);
    } else {
      const combined = Math.sqrt(horizontalSpeed * horizontalSpeed + verticalSpeed * verticalSpeed);
      setInitialVelocity(combined);
    }
  }, [speedControlMode, initialVelocity, horizontalSpeed, verticalSpeed]);

  // Evaluate predictions
  const evaluatePredictions = useCallback(
    (final: EnergyData) => {
      const results: PredictionResult[] = [];
      const initialEnergy = initialEnergyRef.current;
      const efficiency = ((initialEnergy - final.energyLoss) / initialEnergy) * 100;

      if (predictions.initialTotalEnergy) {
        const predicted = parseFloat(predictions.initialTotalEnergy);
        results.push({
          metric: "Initial Total Energy",
          predicted,
          actual: initialEnergy,
          isCorrect: isPredictionCorrect(predicted, initialEnergy),
          accuracy: calculatePredictionAccuracy(predicted, initialEnergy),
        });
      }

      if (predictions.finalTotalEnergy) {
        const predicted = parseFloat(predictions.finalTotalEnergy);
        results.push({
          metric: "Final Total Energy",
          predicted,
          actual: final.totalEnergy,
          isCorrect: isPredictionCorrect(predicted, final.totalEnergy),
          accuracy: calculatePredictionAccuracy(predicted, final.totalEnergy),
        });
      }

      if (predictions.energyLoss) {
        const predicted = parseFloat(predictions.energyLoss);
        results.push({
          metric: "Energy Loss",
          predicted,
          actual: final.energyLoss,
          isCorrect: isPredictionCorrect(predicted, final.energyLoss),
          accuracy: calculatePredictionAccuracy(predicted, final.energyLoss),
        });
      }

      if (predictions.efficiency) {
        const predicted = parseFloat(predictions.efficiency);
        results.push({
          metric: "Efficiency",
          predicted,
          actual: efficiency,
          isCorrect: isPredictionCorrect(predicted, efficiency),
          accuracy: calculatePredictionAccuracy(predicted, efficiency),
        });
      }

      setPredictionResults(results);
      if (results.length > 0) {
        setShowResultsModal(true);
      }
    },
    [predictions]
  );

  // Draw canvas
  const drawCanvas = useCallback(
    (ctx: CanvasRenderingContext2D, ballPosition?: Point) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      drawBackground(ctx, canvas);

      if (bucket) {
        drawBucket(ctx, bucket);
      }

      drawPath(ctx, path);
      drawCurrentPoints(ctx, currentPoints);

      if (ballPosition && isFinite(ballPosition.x) && isFinite(ballPosition.y)) {
        drawBall(ctx, ballPosition);
      }

      if (showMeasurements) {
        drawMeasurements(
          ctx,
          measurements,
          bucket,
          bucketDistance,
          path,
          finalLandingPoint
        );
      }

      if (bucketPlacementMode) {
        ctx.fillStyle = "rgba(255, 255, 255, 0.7)";
        ctx.font = "16px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("Click anywhere to place bucket", canvas.width / 2, 50);
      }
    },
    [
      path,
      currentPoints,
      bucket,
      bucketPlacementMode,
      showMeasurements,
      measurements,
      bucketDistance,
      finalLandingPoint,
    ]
  );

  // Canvas click handler
  const handleCanvasClick = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      if (isAnimating) return;

      const canvas = canvasRef.current;
      if (!canvas) return;

      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      const x = (e.clientX - rect.left) * scaleX;
      const y = (e.clientY - rect.top) * scaleY;

      if (bucketPlacementMode) {
        setBucket({
          x,
          y,
          width: BUCKET_WIDTH,
          height: BUCKET_HEIGHT,
          isHit: false,
        });
        setBucketPlacementMode(false);
        return;
      }

      setCurrentPoints([...currentPoints, { x, y }]);
    },
    [isAnimating, bucketPlacementMode, currentPoints]
  );

  // Complete segment
  const completeSegment = useCallback(() => {
    if (currentPoints.length >= 2) {
      setPath([...path, { type: drawMode, points: [...currentPoints] }]);
      setCurrentPoints([]);
    }
  }, [currentPoints, path, drawMode]);

  // Undo last point
  const undoLastPoint = useCallback(() => {
    if (currentPoints.length > 0) {
      setCurrentPoints(currentPoints.slice(0, -1));
    }
  }, [currentPoints]);

  // Clear all
  const clearAll = useCallback(() => {
    setPath([]);
    setCurrentPoints([]);
    setBucket(null);
    setBucketPlacementMode(false);
    setShowBucketResult(false);
    setBucketHit(false);
    setIsAnimating(false);
    setFinalEnergyData(null);
    setFinalLandingPoint(null);
    setMeasurements([]);
    setPhysicsCalculations(null);
    setPredictions(initialPredictions);
    setPredictionResults([]);
    setShowPredictions(false);
    setShowResultsModal(false);
    setSelectedQuestion(null);
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
  }, []);

  // Load question into simulator
  const loadQuestion = useCallback((question: PhysicsQuestion) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Clear existing state
    clearAll();
    
    // Set the selected question
    setSelectedQuestion(question);

    // Generate path from question
    const generatedPath = generatePathFromQuestion(question, canvas.width);
    setPath(generatedPath);

    // Set velocity based on question parameters
    const velocitySettings = getQuestionVelocity(question);
    setInitialVelocity(velocitySettings.initialVelocity);
    setHorizontalSpeed(velocitySettings.horizontalSpeed);
    setVerticalSpeed(velocitySettings.verticalSpeed);
    setSpeedControlMode(velocitySettings.speedControlMode);
  }, [clearAll]);

  // Stop simulation
  const stopSimulation = useCallback(() => {
    setIsAnimating(false);
    if (finalEnergyData) {
      evaluatePredictions(finalEnergyData);
    }
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
  }, [finalEnergyData, evaluatePredictions]);

  // Bucket controls
  const placeBucket = useCallback(() => {
    setBucketPlacementMode(true);
    setShowBucketResult(false);
    setBucketHit(false);
    if (bucket) {
      setBucket((prev) => (prev ? { ...prev, isHit: false } : null));
    }
  }, [bucket]);

  const removeBucket = useCallback(() => {
    setBucket(null);
    setBucketPlacementMode(false);
    setShowBucketResult(false);
    setBucketHit(false);
  }, []);

  // Run simulation
  const runSimulation = useCallback(() => {
    if (path.length === 0) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    setIsAnimating(true);
    setFinalEnergyData(null);
    setFinalLandingPoint(null);
    setPredictionResults([]);
    setShowResultsModal(false);
    setShowBucketResult(false);
    setBucketHit(false);

    if (bucket) {
      setBucket((prev) => (prev ? { ...prev, isHit: false } : null));
    }

    const pathPoints = getPathPoints(path);

    // Start ball at the first point of the first segment
    const startPoint = pathPoints[0];
    let ballX = startPoint?.x || canvas.width / 2;
    let ballY = startPoint?.y ? startPoint.y - BALL_RADIUS : 50;

    // Calculate direction perpendicular to the first segment (pointing into the surface)
    // Then apply velocity along the segment direction
    let velocityX: number;
    let velocityY: number;

    if (pathPoints.length >= 2) {
      const firstPoint = pathPoints[0];
      const secondPoint = pathPoints[1];
      
      // Calculate segment direction
      const dx = secondPoint.x - firstPoint.x;
      const dy = secondPoint.y - firstPoint.y;
      const segmentLength = Math.sqrt(dx * dx + dy * dy);
      
      // Normalize the direction along the segment
      const dirX = dx / segmentLength;
      const dirY = dy / segmentLength;
      
      // Apply velocity along the segment direction
      const speed = speedControlMode === "separate" 
        ? Math.sqrt(horizontalSpeed * horizontalSpeed + verticalSpeed * verticalSpeed)
        : initialVelocity;
      
      velocityX = dirX * speed;
      velocityY = dirY * speed;
    } else {
      velocityX = speedControlMode === "separate" ? horizontalSpeed : initialVelocity;
      velocityY = speedControlMode === "separate" ? verticalSpeed : 0;
    }

    let isOnSurface = true; // Start on the surface
    let ballInBucket = false;
    let lastContactPoint: Point | null = startPoint || null;

    const initialEnergy = calculateEnergy(velocityX, velocityY, ballY, 0);
    initialEnergyRef.current = initialEnergy.totalEnergy;

    const animate = () => {
      const ctx = canvas.getContext("2d");
      if (!ctx || !canvas) return;

      if (!isOnSurface) {
        velocityY += GRAVITY * 0.016;
      }

      const nextX = ballX + velocityX;
      const nextY = ballY + velocityY;

      if (!isFinite(nextX) || !isFinite(nextY)) {
        setIsAnimating(false);
        const final = energyData;
        setFinalEnergyData(final);
        setFinalLandingPoint({ x: ballX, y: ballY });
        evaluatePredictions(final);
        return;
      }

      if (bucket && !ballInBucket) {
        ballInBucket = checkBucketHit(nextX, nextY, bucket);
        if (ballInBucket) {
          setBucketHit(true);
          setBucket((prev) => (prev ? { ...prev, isHit: true } : null));
          setShowBucketResult(true);
          ballX = bucket.x;
          ballY = bucket.y - bucket.height - BALL_RADIUS;
          velocityX = 0;
          velocityY = 0;
          isOnSurface = true;
          setFinalLandingPoint({ x: ballX, y: GROUND_Y });
        }
      }

      if (!ballInBucket) {
        const collision = getCollisionPoint({ x: nextX, y: nextY }, pathPoints);

        if (collision && nextY >= collision.y - BALL_RADIUS - 5) {
          isOnSurface = true;
          ballX = nextX;
          ballY = collision.y - BALL_RADIUS;

          if (velocityY > 0.5) {
            const impactEnergy = velocityY * 0.3;
            velocityX += velocityX >= 0 ? impactEnergy : -impactEnergy;
            velocityY = 0;
          } else if (velocityY > 0) {
            velocityY = 0;
          }

          if (lastContactPoint) {
            const slopeDx = collision.x - lastContactPoint.x;
            const slopeDy = collision.y - lastContactPoint.y;
            const slopeDistance = Math.sqrt(slopeDx * slopeDx + slopeDy * slopeDy);

            if (slopeDistance > 1) {
              const slopeAngle = Math.atan2(slopeDy, slopeDx);
              const gravityComponent = Math.sin(slopeAngle) * GRAVITY * 0.008;
              velocityX += gravityComponent;
            }
          }

          lastContactPoint = collision;

          const currentSpeed = Math.abs(velocityX);
          if (currentSpeed > 0) {
            const frictionForce = friction * currentSpeed * 0.1;
            velocityX =
              velocityX > 0
                ? Math.max(0, velocityX - frictionForce)
                : Math.min(0, velocityX + frictionForce);
          }
        } else {
          isOnSurface = false;
          lastContactPoint = null;
          ballX = nextX;
          ballY = nextY;

          velocityX *= 0.9995;

          if (ballY + BALL_RADIUS >= GROUND_Y) {
            ballY = GROUND_Y - BALL_RADIUS;
            isOnSurface = true;
            setFinalLandingPoint({ x: ballX, y: GROUND_Y });

            if (velocityY > 1) {
              velocityY *= -0.4;
            } else {
              velocityY = 0;
            }

            velocityX *= 1 - friction * 5;

            if (bucket) {
              setShowBucketResult(true);
            }
          }
        }
      }

      const totalSpeed = Math.sqrt(velocityX * velocityX + velocityY * velocityY);
      if (totalSpeed < 0.01 && isOnSurface) {
        velocityX = 0;
        velocityY = 0;
        const finalEnergy = calculateEnergy(velocityX, velocityY, ballY, initialEnergyRef.current);
        setEnergyData(finalEnergy);
        setFinalEnergyData(finalEnergy);
        if (!finalLandingPoint) {
          setFinalLandingPoint({ x: ballX, y: ballY });
        }
        evaluatePredictions(finalEnergy);
        drawCanvas(ctx, { x: ballX, y: ballY });
        setIsAnimating(false);
        return;
      }

      if (ballX < -200 || ballX > canvas.width + 200) {
        const finalEnergy = calculateEnergy(velocityX, velocityY, ballY, initialEnergyRef.current);
        setEnergyData(finalEnergy);
        setFinalEnergyData(finalEnergy);
        setFinalLandingPoint({ x: ballX, y: ballY });
        evaluatePredictions(finalEnergy);
        setIsAnimating(false);
        return;
      }

      const currentEnergy = calculateEnergy(velocityX, velocityY, ballY, initialEnergyRef.current);
      setEnergyData(currentEnergy);

      drawCanvas(ctx, { x: ballX, y: ballY });
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();
  }, [
    path,
    speedControlMode,
    initialVelocity,
    horizontalSpeed,
    verticalSpeed,
    bucket,
    friction,
    energyData,
    drawCanvas,
    evaluatePredictions,
    finalLandingPoint,
  ]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z" && !e.shiftKey) {
        e.preventDefault();
        if (currentPoints.length > 0 && !isAnimating && !bucketPlacementMode) {
          undoLastPoint();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentPoints, isAnimating, bucketPlacementMode, undoLastPoint]);

  // Draw canvas on state change
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    drawCanvas(ctx);
  }, [drawCanvas]);

  return {
    canvasRef,
    // Path state
    path,
    currentPoints,
    drawMode,
    setDrawMode,
    // Animation
    isAnimating,
    // Speed controls
    friction,
    setFriction,
    initialVelocity,
    setInitialVelocity,
    horizontalSpeed,
    setHorizontalSpeed,
    verticalSpeed,
    setVerticalSpeed,
    speedControlMode,
    setSpeedControlMode,
    // Bucket
    bucket,
    bucketPlacementMode,
    showBucketResult,
    setShowBucketResult,
    bucketHit,
    // Measurements
    measurements,
    showMeasurements,
    setShowMeasurements,
    physicsCalculations,
    bucketDistance,
    finalLandingDistance: finalLandingPoint && path.length > 0 
      ? pixelsToMeters(Math.abs(finalLandingPoint.x - path[0].points[0].x)) 
      : null,
    // Energy
    energyData,
    finalEnergyData,
    initialEnergyRef,
    // Predictions
    predictions,
    setPredictions,
    predictionResults,
    showPredictions,
    setShowPredictions,
    showResultsModal,
    setShowResultsModal,
    // Questions
    selectedQuestion,
    setSelectedQuestion,
    loadQuestion,
    // Actions
    handleCanvasClick,
    completeSegment,
    undoLastPoint,
    clearAll,
    stopSimulation,
    placeBucket,
    removeBucket,
    runSimulation,
  };
}
