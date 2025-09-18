import React from "react";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";

export default function VanishingExploding() {
  const [layers, setLayers] = React.useState(10);
  const [mean, setMean] = React.useState(0);
  const [std, setStd] = React.useState(0.5);
  const [activation, setActivation] = React.useState<"linear" | "tanh" | "relu">("tanh");

  // Simulate gradient magnitude as product of random Jacobian norms
  const simulate = React.useCallback(() => {
    let g = 1;
    for (let i = 0; i < layers; i++) {
      let j = Math.exp(mean + std * gaussian());
      if (activation === "tanh") j *= 0.8; // squashing reduces gradient
      if (activation === "relu") j *= 1.0; // piecewise linear
      g *= j;
    }
    return g;
  }, [layers, mean, std, activation]);

  const runs = 200;
  const data = React.useMemo(() => {
    // Generate multiple samples
    const samples = Array.from({ length: runs }, simulate);
    // Ensure we have some initial data spread for visualization
    return [...samples, 0.01, 0.1, 1, 10, 100]; // Add reference points
  }, [simulate, runs]);

  // Convert to log scale and bin the data
  const logData = data.map((d) => Math.log10(Math.max(1e-8, d)));
  const min = Math.min(...logData);
  const max = Math.max(...logData);
  const bins = 20;
  const step = (max - min) / bins || 1;
  
  // Create histogram with minimum height for visibility
  const hist = Array.from({ length: bins }, () => 1); // Start with minimum height
  logData.forEach((v) => {
    const idx = Math.min(bins - 1, Math.max(0, Math.floor((v - min) / step)));
    hist[idx]++;
  });
  
  // Normalize heights to percentage but keep minimum visibility
  const maxHeight = Math.max(...hist);
  const normalizedHist = hist.map(h => Math.max(5, (h / maxHeight) * 100));

  // Calculate if we're seeing vanishing or exploding based on the distribution
  const meanGradient = logData.reduce((a, b) => a + b, 0) / logData.length;
  const isVanishing = meanGradient < -2;
  const isExploding = meanGradient > 2;

  return (
    <div className="space-y-6">
      {/* Introduction */}
      <div className="neu-surface rounded-xl p-6">
        <h3 className="heading text-xl font-semibold mb-3 text-brand-purple">
          Gradient Flow Simulator
        </h3>
        <p className="text-base mb-4">
          This simulator shows how gradients (learning signals) can become too weak or too strong
          as they flow through a deep neural network. Adjust the controls below to see how
          different network configurations affect gradient behavior.
        </p>
        <div className="bg-foreground/5 rounded-lg p-4">
          <h4 className="font-semibold mb-2">Current Status</h4>
          <div className="text-sm">
            {isVanishing ? (
              <div className="text-brand-pink">
                ⚠️ Gradients are vanishing! The learning signal is becoming too weak.
              </div>
            ) : isExploding ? (
              <div className="text-brand-blue">
                ⚠️ Gradients are exploding! The learning signal is becoming too strong.
              </div>
            ) : (
              <div className="text-brand-purple">
                ✓ Gradients are stable. The network should learn well.
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        {/* Network Controls */}
        <div className="neu-surface rounded-xl p-6">
          <h4 className="heading text-lg font-semibold mb-4 text-brand-pink">Network Settings</h4>
          
          <div className="space-y-6">
            {/* Network Depth */}
            <div>
              <label className="block mb-2 font-medium">Network Depth</label>
              <p className="text-sm text-foreground/70 mb-2">
                How many layers deep is your network? More layers can make gradients more unstable.
              </p>
              <div className="flex items-center gap-3">
                <span className="w-16 text-sm">{layers} layers</span>
                <Slider 
                  value={[layers]} 
                  min={1} 
                  max={50} 
                  step={1} 
                  onValueChange={(v) => setLayers(v[0])} 
                />
              </div>
            </div>

            {/* Weight Distribution */}
            <div>
              <label className="block mb-2 font-medium">Weight Distribution</label>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm mb-1">Average Weight Size</label>
                  <div className="flex items-center gap-3">
                    <span className="w-16 text-sm">{mean.toFixed(2)}</span>
                    <Slider 
                      value={[mean]} 
                      min={-0.5} 
                      max={0.5} 
                      step={0.01} 
                      onValueChange={(v) => setMean(v[0])} 
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm mb-1">Weight Variation</label>
                  <div className="flex items-center gap-3">
                    <span className="w-16 text-sm">{std.toFixed(2)}</span>
                    <Slider 
                      value={[std]} 
                      min={0.1} 
                      max={1.0} 
                      step={0.01} 
                      onValueChange={(v) => setStd(v[0])} 
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Activation Function */}
            <div>
              <label className="block mb-2 font-medium">Activation Function</label>
              <p className="text-sm text-foreground/70 mb-2">
                Different activation functions can help stabilize gradients.
              </p>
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

        {/* Visualization */}
        <div className="space-y-4">
          <div className="neu-surface rounded-xl p-6">
            <h4 className="heading text-lg font-semibold mb-4 text-brand-blue">Gradient Distribution</h4>
            <div className="space-y-4">
              {/* Axis Labels */}
              <div className="flex justify-between text-xs text-foreground/70 px-2">
                <span>Very Small</span>
                <span>Gradient Size</span>
                <span>Very Large</span>
              </div>

              {/* Histogram */}
              <div className="relative">
                {/* Y-axis label */}
                <div 
                  className="absolute -left-6 top-1/2 -rotate-90 text-xs text-foreground/70"
                  style={{ transformOrigin: '0 0' }}
                >
                  Frequency
                </div>
                
                {/* Histogram bars */}
                <div className="h-48 grid grid-cols-20 gap-1 items-end border-b border-l border-foreground/20 p-2">
                  {normalizedHist.map((height, i) => (
                    <div 
                      key={i} 
                      className={cn(
                        "transition-all duration-300 relative group",
                        i < bins/3 ? "bg-brand-pink-50" :
                        i > (2*bins)/3 ? "bg-brand-blue-50" :
                        "bg-brand-purple-50"
                      )}
                      style={{ height: `${height}%` }}
                    >
                      {/* Tooltip */}
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block z-10">
                        <div className="bg-foreground/90 text-background px-2 py-1 rounded text-xs whitespace-nowrap">
                          {Math.pow(10, i * step + min).toFixed(2)}x original size
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Region Labels */}
              <div className="grid grid-cols-3 text-center">
                <div className="space-y-1">
                  <div className="h-2 w-8 bg-brand-pink-50 mx-auto rounded"/>
                  <div className="text-sm text-brand-pink font-medium">Vanishing<br/>Gradients</div>
                  <div className="text-xs text-foreground/70">Too weak to learn</div>
                </div>
                <div className="space-y-1">
                  <div className="h-2 w-8 bg-brand-purple-50 mx-auto rounded"/>
                  <div className="text-sm text-brand-purple font-medium">Stable<br/>Region</div>
                  <div className="text-xs text-foreground/70">Good learning</div>
                </div>
                <div className="space-y-1">
                  <div className="h-2 w-8 bg-brand-blue-50 mx-auto rounded"/>
                  <div className="text-sm text-brand-blue font-medium">Exploding<br/>Gradients</div>
                  <div className="text-xs text-foreground/70">Too strong</div>
                </div>
              </div>
            </div>
          </div>

          {/* Reading Guide */}
          <div className="bg-foreground/5 rounded-lg p-4">
            <h4 className="font-semibold mb-2">Understanding the Visualization</h4>
            <div className="space-y-4 text-sm">
              <p>
                This chart shows how much the learning signal changes as it flows backward
                through the network. Each bar represents a different gradient size, and
                the height shows how often that size occurs.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-brand-pink/50"/>
                  <span>Pink region: Gradients have shrunk to less than 1% of their original size</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-brand-purple/50"/>
                  <span>Purple region: Gradients maintain a good size for learning</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-brand-blue/50"/>
                  <span>Blue region: Gradients have grown over 100x their original size</span>
                </li>
              </ul>
              <p className="text-xs text-foreground/70">
                Hover over bars to see exact gradient sizes
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Box-Muller transform
function gaussian() {
  let u = 0, v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
}


