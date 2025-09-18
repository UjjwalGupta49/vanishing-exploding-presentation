import React from "react";
import Math from "@/components/Math";

export default function Initialization() {
  return (
    <div className="space-y-5">
      <p className="text-lg leading-relaxed">
        Careful weight initialization helps keep activations and gradients at a
        reasonable scale through depth. The goal is to preserve variance from layer to
        layer so signals neither explode nor vanish at the start of training.
      </p>

      <div>
        <h4 className="heading text-xl font-semibold mb-2">Single neuron intuition</h4>
        <p className="text-sm text-foreground/80">
          For <Math expression={"Z = \\sum_{i=1}^{n} W_i X_i"} block={false} /> with inputs standardized to mean 0 and variance 1,
          choosing <Math expression={"\\operatorname{Var}(W_i) = 1/n"} block={false} /> keeps <Math expression={"\\operatorname{Var}(Z)"} block={false} /> near 1.
        </p>
      </div>

      <div className="space-y-2">
        <h4 className="heading text-xl font-semibold">Xavier/Glorot (tanh, linear)</h4>
        <Math block expression={"W \\sim \\mathcal{N}\\!\\left(0, \\; \\frac{1}{n_{in}} \\right)"} />
        <p className="text-sm text-foreground/80">
          For squashing activations like tanh, <Math expression={"1/n_{in}"} block={false} /> variance helps maintain scale.
        </p>
      </div>

      <div className="space-y-2">
        <h4 className="heading text-xl font-semibold">He/Kaiming (ReLU)</h4>
        <Math block expression={"W \\sim \\mathcal{N}\\!\\left(0, \\; \\frac{2}{n_{in}} \\right)"} />
        <p className="text-sm text-foreground/80">
          For ReLU-like activations, doubling the variance (<Math expression={"2/n_{in}"} block={false} />) compensates for
          the half-rectifying effect and keeps activations stable.
        </p>
      </div>

      <p className="text-sm text-foreground/80">
        These schemes reduce the chance of vanishing/exploding at initialization, enabling deeper
        models to start training effectively. Normalization layers and residual connections provide
        further stabilization during training.
      </p>
    </div>
  );
}


