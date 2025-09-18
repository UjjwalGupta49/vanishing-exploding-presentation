import React from "react";

export default function TrainingPipeline() {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="heading text-xl font-semibold mb-3">Training Loop</h3>
        <ol className="list-decimal pl-6 space-y-2 text-lg">
          <li>Forward pass: data flows through network layer by layer</li>
          <li>Loss calculation: measure how far predictions are from targets</li>
          <li>Backward pass: compute how each weight affected the error</li>
          <li>Update weights: adjust them to reduce future errors</li>
          <li>Repeat with new data until the network performs well</li>
        </ol>
      </div>

      <div className="bg-foreground/5 rounded-lg p-4">
        <h3 className="heading text-xl font-semibold mb-2">Common Challenges</h3>
        <ul className="space-y-2">
          <li>
            <span className="font-semibold">Vanishing Gradients:</span> Error signals become too weak
            to guide early layers effectively
          </li>
          <li>
            <span className="font-semibold">Exploding Gradients:</span> Error signals grow out of
            control, causing erratic updates
          </li>
          <li>
            <span className="font-semibold">Solutions:</span> Better initialization, normalization
            layers, skip connections, and careful architecture design
          </li>
        </ul>
      </div>

      <div>
        <h3 className="heading text-xl font-semibold mb-2">Practical Tips</h3>
        <ul className="list-disc pl-6 space-y-1">
          <li>Start with proven architectures and initialization schemes</li>
          <li>Monitor gradient norms during training to spot problems early</li>
          <li>Use gradient clipping if values become unstable</li>
          <li>Consider adding normalization layers if training is unstable</li>
        </ul>
      </div>
    </div>
  );
}


