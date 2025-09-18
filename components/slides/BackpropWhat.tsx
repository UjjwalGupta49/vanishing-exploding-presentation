import React from "react";
import Math from "@/components/Math";
import Image from "next/image";

export default function BackpropWhat() {
  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-[2fr,1fr] gap-6 items-start">
        <div className="space-y-4">
          <h2 className="heading text-2xl font-semibold text-brand-purple">
            Understanding Backpropagation
          </h2>
          <p className="text-lg leading-relaxed">
            Backpropagation is how neural networks learn from mistakes. When a network makes a prediction,
            we measure how wrong it was (the loss), then backprop figures out how much each weight
            contributed to that error and adjusts them to do better next time.
          </p>
        </div>
        <div className="neu-surface p-4 rounded-xl">
          <Image
            src="/network.svg"
            alt="Neural network diagram"
            width={200}
            height={160}
            className="w-full h-auto dark:invert"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <div className="neu-surface rounded-xl p-6 space-y-4">
          <h3 className="heading text-xl font-semibold text-brand-pink">Training Process</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-brand-pink/10 flex items-center justify-center text-brand-pink shrink-0">1</div>
              <div>
                <h4 className="font-semibold">Forward Pass</h4>
                <p className="text-sm">Data flows through layers, each applying weights and activations</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-brand-purple/10 flex items-center justify-center text-brand-purple shrink-0">2</div>
              <div>
                <h4 className="font-semibold">Loss Calculation</h4>
                <p className="text-sm">Compare predictions with actual targets to measure error</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue shrink-0">3</div>
              <div>
                <h4 className="font-semibold">Backward Pass</h4>
                <p className="text-sm">Error signals flow back, computing each weight&apos;s contribution</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-brand-yellow/10 flex items-center justify-center text-brand-yellow shrink-0">4</div>
              <div>
                <h4 className="font-semibold">Weight Updates</h4>
                <p className="text-sm">Adjust weights to reduce error on future predictions</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="neu-surface rounded-xl p-6">
            <h3 className="heading text-xl font-semibold mb-4 text-brand-blue">The Math</h3>
            <div className="space-y-4">
              <div>
                <Math block expression={"L = \\mathcal{L}(y, f_\\theta(x))"} />
                <p className="text-sm text-foreground/80 mt-1">
                  Loss measures prediction error
                </p>
              </div>
              <div>
                <Math
                  block
                  expression={"\\frac{\\partial L}{\\partial \\theta} = \\frac{\\partial L}{\\partial y} \\cdot \\frac{\\partial y}{\\partial \\theta}"}
                />
                <p className="text-sm text-foreground/80 mt-1">
                  Chain rule connects each weight to the final error
                </p>
              </div>
            </div>
          </div>

          <div className="neu-surface rounded-xl p-6">
            <h3 className="heading text-xl font-semibold mb-2 text-brand-yellow">Quick Facts</h3>
            <ul className="list-disc pl-4 space-y-2 text-sm">
              <li>Invented in 1986 by Rumelhart, Hinton, and Williams</li>
              <li>Made deep learning practical by solving the credit assignment problem</li>
              <li>Computationally efficient: O(n) in number of weights</li>
              <li>Used in virtually all modern neural networks</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="neu-surface rounded-xl p-6">
        <h3 className="heading text-xl font-semibold mb-3 text-brand-purple">The Challenge of Depth</h3>
        <div className="grid sm:grid-cols-[1fr,2fr] gap-6 items-center">
          <Image
            src="/gradient-flow.svg"
            alt="Gradient flow diagram"
            width={200}
            height={200}
            className="w-full h-auto dark:invert"
          />
          <div className="space-y-3">
            <p className="text-base">
              In deep networks, error signals must flow backward through many layers. Like a game of
              telephone, this signal can become distorted: either too faint to be useful (vanishing) or
              too amplified to be stable (exploding).
            </p>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="bg-foreground/5 rounded-lg p-3">
                <span className="font-semibold text-brand-pink">Vanishing:</span> Signal becomes too weak,
                early layers stop learning
              </div>
              <div className="bg-foreground/5 rounded-lg p-3">
                <span className="font-semibold text-brand-blue">Exploding:</span> Signal grows out of
                control, causing unstable updates
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


