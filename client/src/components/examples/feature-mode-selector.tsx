import { useState } from "react"
import { FeatureModeSelector } from "../feature-mode-selector"
import type { FeatureMode } from "@shared/schema"

export default function FeatureModeExample() {
  const [currentMode, setCurrentMode] = useState<FeatureMode>("topics")

  const handleModeChange = (mode: FeatureMode) => {
    console.log("Mode changed to:", mode)
    setCurrentMode(mode)
  }

  return (
    <div className="w-80 bg-background">
      <FeatureModeSelector
        currentMode={currentMode}
        onModeChange={handleModeChange}
      />
    </div>
  )
}