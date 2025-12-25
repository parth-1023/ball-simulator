import type { PredictionData } from "@/types/physics";
import { useSimulator } from "@/hooks/useSimulator";
import { Header } from "./Header";
import { StatusBar } from "./StatusBar";
import { ControlPanel } from "./ControlPanel";
import { EnergyDisplay } from "./EnergyDisplay";
import { InstructionsPanel } from "./InstructionsPanel";
import { PhysicsCalculationsPanel } from "./PhysicsCalculationsPanel";
import { MeasurementsPanel } from "./MeasurementsPanel";
import { PredictionPanel } from "./PredictionPanel";
import { PredictionResultsModal } from "./PredictionResultsModal";
import { BucketResultModal } from "./BucketResultModal";
import { QuestionsPanel } from "./QuestionsPanel";

export function BallPathSimulator() {
  const {
    canvasRef,
    path,
    currentPoints,
    drawMode,
    setDrawMode,
    isAnimating,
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
    bucket,
    bucketPlacementMode,
    showBucketResult,
    setShowBucketResult,
    bucketHit,
    measurements,
    showMeasurements,
    setShowMeasurements,
    physicsCalculations,
    bucketDistance,
    finalLandingDistance,
    energyData,
    finalEnergyData,
    initialEnergyRef,
    predictions,
    setPredictions,
    predictionResults,
    showPredictions,
    setShowPredictions,
    showResultsModal,
    setShowResultsModal,
    handleCanvasClick,
    completeSegment,
    undoLastPoint,
    clearAll,
    stopSimulation,
    placeBucket,
    removeBucket,
    runSimulation,
    selectedQuestion,
    setSelectedQuestion,
    loadQuestion,
  } = useSimulator();

  const handlePredictionChange = (field: keyof PredictionData, value: string) => {
    setPredictions((prev) => ({ ...prev, [field]: value }));
  };

  const handleLoadQuestion = () => {
    if (selectedQuestion) {
      loadQuestion(selectedQuestion);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-secondary to-background flex flex-col">
      {/* Modals */}
      <BucketResultModal
        isOpen={showBucketResult}
        isHit={bucketHit}
        onClose={() => setShowBucketResult(false)}
        onTryAgain={() => {
          setShowBucketResult(false);
          clearAll();
        }}
      />

      <PredictionResultsModal
        isOpen={showResultsModal}
        onClose={() => setShowResultsModal(false)}
        onTryAgain={() => {
          setShowResultsModal(false);
          clearAll();
        }}
        results={predictionResults}
      />

      {/* Header */}
      <Header />

      {/* Controls */}
      <ControlPanel
        drawMode={drawMode}
        setDrawMode={setDrawMode}
        speedControlMode={speedControlMode}
        setSpeedControlMode={setSpeedControlMode}
        initialVelocity={initialVelocity}
        setInitialVelocity={setInitialVelocity}
        horizontalSpeed={horizontalSpeed}
        setHorizontalSpeed={setHorizontalSpeed}
        verticalSpeed={verticalSpeed}
        setVerticalSpeed={setVerticalSpeed}
        friction={friction}
        setFriction={setFriction}
        showMeasurements={showMeasurements}
        setShowMeasurements={setShowMeasurements}
        isAnimating={isAnimating}
        bucketPlacementMode={bucketPlacementMode}
        currentPointsLength={currentPoints.length}
        pathLength={path.length}
        hasBucket={!!bucket}
        onCompleteSegment={completeSegment}
        onUndoLastPoint={undoLastPoint}
        onPlaceBucket={placeBucket}
        onRemoveBucket={removeBucket}
        onShowPredictions={() => setShowPredictions(!showPredictions)}
        showPredictions={showPredictions}
        onRunSimulation={runSimulation}
        onStopSimulation={stopSimulation}
        onClearAll={clearAll}
      />

      {/* Main Content */}
      <div className="flex-1 p-4 md:p-6 flex flex-col lg:flex-row gap-4">
        {/* Canvas */}
        <div className="flex-1 min-h-[400px]">
          <canvas
            ref={canvasRef}
            width={1400}
            height={700}
            onClick={handleCanvasClick}
            className={`w-full h-full border-4 border-card/50 rounded-lg shadow-2xl cursor-crosshair`}
            style={{ display: "block" }}
          />
        </div>

        {/* Sidebar */}
        <div className="w-full lg:w-80 flex flex-col gap-4 overflow-y-auto max-h-[calc(100vh-300px)]">
          <QuestionsPanel
            selectedQuestion={selectedQuestion}
            onSelectQuestion={setSelectedQuestion}
            onLoadQuestion={handleLoadQuestion}
            isAnimating={isAnimating}
          />
          <InstructionsPanel />
          <PhysicsCalculationsPanel calculations={physicsCalculations} />
          <MeasurementsPanel
            measurements={measurements}
            showMeasurements={showMeasurements}
            bucketDistance={bucket ? bucketDistance : null}
          />
          {showPredictions && (
            <PredictionPanel
              predictions={predictions}
              onPredictionChange={handlePredictionChange}
              isAnimating={isAnimating}
            />
          )}
          <EnergyDisplay
            energyData={energyData}
            finalEnergyData={finalEnergyData}
            isAnimating={isAnimating}
            initialEnergy={initialEnergyRef.current}
          />
        </div>
      </div>

      {/* Status Bar */}
      <StatusBar
        isAnimating={isAnimating}
        bucketPlacementMode={bucketPlacementMode}
        currentPointsCount={currentPoints.length}
        pathSegmentsCount={path.length}
        speedControlMode={speedControlMode}
        initialVelocity={initialVelocity}
        horizontalSpeed={horizontalSpeed}
        verticalSpeed={verticalSpeed}
        friction={friction}
        bucketDistance={bucket ? bucketDistance : null}
        predictionScore={
          predictionResults.length > 0
            ? { correct: predictionResults.filter((r) => r.isCorrect).length, total: predictionResults.length }
            : null
        }
        finalDistance={finalLandingDistance}
      />
    </div>
  );
}
