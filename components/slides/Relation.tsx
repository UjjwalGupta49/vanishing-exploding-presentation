import React from "react";
import Math from "@/components/Math";

export default function Relation() {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="heading text-xl font-semibold mb-3">The Core Problem</h3>
        <p className="text-lg leading-relaxed">
          During backpropagation, error signals are multiplied by many factors as they flow
          backward. Like a game of telephone where each person either whispers (multiplies by
          a small number) or shouts (multiplies by a large number), the message can become
          either too quiet to hear or chaotically loud.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="bg-foreground/5 rounded-lg p-4">
          <h4 className="heading text-lg font-semibold mb-2">Vanishing Gradients</h4>
          <ul className="list-disc pl-4 space-y-1">
            <li>Early layers receive tiny updates</li>
            <li>Training progress becomes very slow</li>
            <li>Network can&apos;t learn long-range patterns</li>
            <li>Common with deep networks and sigmoid/tanh</li>
          </ul>
        </div>

        <div className="bg-foreground/5 rounded-lg p-4">
          <h4 className="heading text-lg font-semibold mb-2">Exploding Gradients</h4>
          <ul className="list-disc pl-4 space-y-1">
            <li>Updates become extremely large</li>
            <li>Training becomes unstable</li>
            <li>Weights can overflow to NaN</li>
            <li>Common with poor initialization/RNNs</li>
          </ul>
        </div>
      </div>

      <div>
        <h3 className="heading text-xl font-semibold mb-3">Mathematical View</h3>
        <Math
          block
          expression={"\\left\\|\\nabla_{h_0} L\\right\\| \\approx \\left\\|\\nabla_{h_L} L\\right\\| \\cdot \\prod_{l=1}^L \\left\\| J_l \\right\\|"}
        />
        <p className="text-sm text-foreground/80 mt-2">
          The error signal is multiplied by many Jacobian matrices (J_l) as it flows backward.
          If these matrices have small values, their product shrinks exponentially; if they
          have large values, their product grows exponentially.
        </p>
      </div>

      <div>
        <h3 className="heading text-xl font-semibold mb-2">Modern Solutions</h3>
        <ul className="list-disc pl-6 space-y-1">
          <li>ReLU activation keeps gradients stable (no saturation)</li>
          <li>ResNet skip connections provide shortcuts for gradients</li>
          <li>Layer normalization prevents signal magnitude drift</li>
          <li>Careful initialization keeps variance stable across layers</li>
        </ul>
      </div>
    </div>
  );
}


