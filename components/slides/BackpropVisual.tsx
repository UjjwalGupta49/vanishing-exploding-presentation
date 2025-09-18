import React from "react";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";
import Image from "next/image";

function act(x: number, kind: "linear" | "tanh" | "relu") {
  if (kind === "tanh") return Math.tanh(x);
  if (kind === "relu") return x > 0 ? x : 0;
  return x;
}
function actDeriv(x: number, kind: "linear" | "tanh" | "relu") {
  if (kind === "tanh") {
    const t = Math.tanh(x);
    return 1 - t * t;
  }
  if (kind === "relu") return x > 0 ? 1 : 0;
  return 1;
}

export default function BackpropVisual() {
  const [x, setX] = React.useState(1);
  const [yTarget, setYTarget] = React.useState(1);
  const [w1, setW1] = React.useState(0.8);
  const [b1, setB1] = React.useState(0);
  const [w2, setW2] = React.useState(1);
  const [b2, setB2] = React.useState(0);
  const [activation, setActivation] = React.useState<"linear" | "tanh" | "relu">("tanh");

  // Network computations
  const z1 = w1 * x + b1;
  const h1 = act(z1, activation);
  const y = w2 * h1 + b2;
  const diff = y - yTarget;
  const loss = 0.5 * diff * diff;

  // Backprop gradients
  const dL_dy = diff;
  const dy_dw2 = h1;
  const dy_db2 = 1;
  const dy_dh1 = w2;
  const dh1_dz1 = actDeriv(z1, activation);
  const dz1_dw1 = x;
  const dz1_db1 = 1;

  const dL_dw2 = dL_dy * dy_dw2;
  const dL_db2 = dL_dy * dy_db2;
  const dL_dh1 = dL_dy * dy_dh1;
  const dL_dz1 = dL_dh1 * dh1_dz1;
  const dL_dw1 = dL_dz1 * dz1_dw1;
  const dL_db1 = dL_dz1 * dz1_db1;

  return (
    <div className="space-y-6">
      {/* Introduction */}
      <div className="neu-surface rounded-xl p-6">
        <h3 className="heading text-xl font-semibold mb-3 text-brand-purple">
          Interactive Neural Network
        </h3>
        <p className="text-base mb-4">
          This is a simple neural network with one hidden layer. You can adjust the inputs,
          weights, and see how the network learns. The network tries to match its output
          to your target value by updating its weights based on the error.
        </p>
        <div className="bg-foreground/5 rounded-lg p-4">
          <h4 className="font-semibold mb-2">How to Use</h4>
          <ul className="list-disc pl-4 space-y-1 text-sm">
            <li>Move the <span className="text-brand-pink">Input</span> slider to change what goes into the network</li>
            <li>Set a <span className="text-brand-blue">Target</span> value you want the network to reach</li>
            <li>Adjust <span className="text-brand-purple">Weights</span> to see how they affect the output</li>
            <li>Watch how the <span className="text-brand-yellow">Error</span> changes with your adjustments</li>
          </ul>
        </div>
      </div>

      <div className={cn("grid sm:grid-cols-2 gap-4")}>
        {/* Network Controls */}
        <div className="neu-surface rounded-xl p-6">
          <h4 className="heading text-lg font-semibold mb-4 text-brand-pink">Network Controls</h4>
          
          <div className="space-y-6">
            {/* Input & Target */}
            <div className="space-y-4">
              <div>
                <label className="block mb-2 font-medium">Input Signal</label>
                <div className="flex items-center gap-3">
                  <span className="w-16 text-sm">{x.toFixed(2)}</span>
                  <Slider value={[x]} min={-3} max={3} step={0.01} onValueChange={(v) => setX(v[0])} />
                </div>
              </div>
              <div>
                <label className="block mb-2 font-medium">Target Output</label>
                <div className="flex items-center gap-3">
                  <span className="w-16 text-sm">{yTarget.toFixed(2)}</span>
                  <Slider value={[yTarget]} min={-3} max={3} step={0.01} onValueChange={(v) => setYTarget(v[0])} />
                </div>
              </div>
            </div>

            {/* Weights & Biases */}
            <div>
              <h5 className="font-medium mb-3">Network Parameters</h5>
              <div className="grid gap-3">
                <div>
                  <label className="block mb-1 text-sm">Weight 1 (Hidden Layer)</label>
                  <div className="flex items-center gap-3">
                    <span className="w-16 text-sm">{w1.toFixed(2)}</span>
                    <Slider value={[w1]} min={-3} max={3} step={0.01} onValueChange={(v) => setW1(v[0])} />
                  </div>
                </div>
                <div>
                  <label className="block mb-1 text-sm">Bias 1 (Hidden Layer)</label>
                  <div className="flex items-center gap-3">
                    <span className="w-16 text-sm">{b1.toFixed(2)}</span>
                    <Slider value={[b1]} min={-2} max={2} step={0.01} onValueChange={(v) => setB1(v[0])} />
                  </div>
                </div>
                <div>
                  <label className="block mb-1 text-sm">Weight 2 (Output Layer)</label>
                  <div className="flex items-center gap-3">
                    <span className="w-16 text-sm">{w2.toFixed(2)}</span>
                    <Slider value={[w2]} min={-3} max={3} step={0.01} onValueChange={(v) => setW2(v[0])} />
                  </div>
                </div>
                <div>
                  <label className="block mb-1 text-sm">Bias 2 (Output Layer)</label>
                  <div className="flex items-center gap-3">
                    <span className="w-16 text-sm">{b2.toFixed(2)}</span>
                    <Slider value={[b2]} min={-2} max={2} step={0.01} onValueChange={(v) => setB2(v[0])} />
                  </div>
                </div>
              </div>
            </div>

            {/* Activation Functions */}
            <div>
              <h5 className="font-medium mb-2">Activation Function</h5>
              <div className="flex gap-3">
                <button
                  className={cn(
                    "neu-surface neu-interactive rounded-lg px-4 py-2 text-sm",
                    activation === "linear" && "neu-pressed text-brand-pink"
                  )}
                  onClick={() => setActivation("linear")}
                >
                  Linear
                </button>
                <button
                  className={cn(
                    "neu-surface neu-interactive rounded-lg px-4 py-2 text-sm",
                    activation === "tanh" && "neu-pressed text-brand-purple"
                  )}
                  onClick={() => setActivation("tanh")}
                >
                  Tanh
                </button>
                <button
                  className={cn(
                    "neu-surface neu-interactive rounded-lg px-4 py-2 text-sm",
                    activation === "relu" && "neu-pressed text-brand-blue"
                  )}
                  onClick={() => setActivation("relu")}
                >
                  ReLU
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Network State */}
        <div className="space-y-4">
          {/* Network Output */}
          <div className="neu-surface rounded-xl p-6">
            <h4 className="heading text-lg font-semibold mb-4 text-brand-blue">Network Output</h4>
            <div className="space-y-4">
              <div>
                <h5 className="font-medium mb-2">Hidden Layer</h5>
                <div className="grid grid-cols-2 gap-3 text-sm bg-foreground/5 rounded-lg p-3">
                  <div>
                    <span className="text-brand-purple">Before Activation:</span>
                    <div className="font-mono">{z1.toFixed(3)}</div>
                  </div>
                  <div>
                    <span className="text-brand-purple">After Activation:</span>
                    <div className="font-mono">{h1.toFixed(3)}</div>
                  </div>
                </div>
              </div>
              <div>
                <h5 className="font-medium mb-2">Final Output</h5>
                <div className="grid grid-cols-2 gap-3 text-sm bg-foreground/5 rounded-lg p-3">
                  <div>
                    <span className="text-brand-blue">Network Output:</span>
                    <div className="font-mono">{y.toFixed(3)}</div>
                  </div>
                  <div>
                    <span className="text-brand-pink">Error (Loss):</span>
                    <div className="font-mono">{loss.toFixed(4)}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Learning Signals */}
          <div className="neu-surface rounded-xl p-6">
            <h4 className="heading text-lg font-semibold mb-4 text-brand-yellow">Learning Signals</h4>
            <p className="text-sm mb-4">
              These values show how much each weight should change to reduce the error.
              Larger values mean bigger updates are needed.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h5 className="font-medium mb-2">Hidden Layer</h5>
                <div className="space-y-2 text-sm bg-foreground/5 rounded-lg p-3">
                  <div>Weight: {dL_dw1.toFixed(3)}</div>
                  <div>Bias: {dL_db1.toFixed(3)}</div>
                </div>
              </div>
              <div>
                <h5 className="font-medium mb-2">Output Layer</h5>
                <div className="space-y-2 text-sm bg-foreground/5 rounded-lg p-3">
                  <div>Weight: {dL_dw2.toFixed(3)}</div>
                  <div>Bias: {dL_db2.toFixed(3)}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


