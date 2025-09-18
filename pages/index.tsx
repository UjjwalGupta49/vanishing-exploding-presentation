import { useMemo } from "react";
import Slide from "@/components/Slide";
import SlideDeck from "@/components/SlideDeck";
import { useSlides } from "@/hooks/useSlides";
import Navigation from "@/components/Navigation";
import dynamic from "next/dynamic";
import Image from "next/image";

const BackpropWhat = dynamic(() => import("@/components/slides/BackpropWhat"));
const BackpropVisual = dynamic(() => import("@/components/slides/BackpropVisual"), { ssr: false });
const TrainingPipeline = dynamic(() => import("@/components/slides/TrainingPipeline"));
const VanishingExploding = dynamic(() => import("@/components/slides/VanishingExploding"), { ssr: false });
const Relation = dynamic(() => import("@/components/slides/Relation"));
const Initialization = dynamic(() => import("@/components/slides/Initialization"));

export default function Home() {
  const slides = useMemo(
    () => [
      <Slide key="title" title="Vanishing and Exploding Gradients" className="">
        <div className="space-y-8">
          {/* Introduction */}
          <div className="grid sm:grid-cols-[2fr,1fr] gap-6 items-start">
            <div className="space-y-4">
              <p className="text-lg leading-relaxed">
                Deep neural networks learn through backpropagation, but this process can face
                challenges when networks become very deep. This presentation explores these
                challenges and their solutions through interactive visualizations.
              </p>
              <div className="bg-foreground/5 rounded-lg p-4">
                <h3 className="font-semibold mb-2 text-brand-purple">Key Topics</h3>
                <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-2">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-brand-pink"/>
                    <span>Backpropagation Basics</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-brand-purple"/>
                    <span>Visual Examples</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-brand-blue"/>
                    <span>Training Process</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-brand-yellow"/>
                    <span>Gradient Problems</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="neu-surface rounded-xl p-4">
              <Image
                src="/concept-overview.svg"
                alt="Neural network concept overview"
                width={400}
                height={300}
                className="w-full h-auto dark:invert"
              />
            </div>
          </div>

          {/* Quick Overview */}
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="neu-surface rounded-xl p-4">
              <h3 className="font-semibold mb-2 text-brand-pink">The Challenge</h3>
              <p className="text-sm">
                As neural networks get deeper, the learning signal can become too weak
                (vanishing) or too strong (exploding), making training difficult.
              </p>
            </div>
            <div className="neu-surface rounded-xl p-4">
              <h3 className="font-semibold mb-2 text-brand-purple">Why It Matters</h3>
              <p className="text-sm">
                Understanding these issues is crucial for training deep networks effectively
                and building more robust AI systems.
              </p>
            </div>
            <div className="neu-surface rounded-xl p-4">
              <h3 className="font-semibold mb-2 text-brand-blue">Our Approach</h3>
              <p className="text-sm">
                We&apos;ll use interactive visualizations to understand the problem and explore
                practical solutions used in modern networks.
              </p>
            </div>
          </div>

          {/* Navigation Help */}
          <div className="bg-foreground/5 rounded-lg p-4 text-sm text-center">
            Use arrow keys or swipe to navigate • Press H for keyboard shortcuts
          </div>
        </div>
      </Slide>,
      <Slide key="bp-what" title="What is backpropagation?">
        <BackpropWhat />
      </Slide>,
      <Slide key="bp-visual" title="Visual example of backpropagation">
        <BackpropVisual />
      </Slide>,
      <Slide key="bp-train" title="Backprop in model training">
        <TrainingPipeline />
      </Slide>,
      <Slide key="ve-grad" title="Vanishing and Exploding Gradients">
        <VanishingExploding />
      </Slide>,
      <Slide key="relation" title="How backprop and exploding gradients relate">
        <Relation />
      </Slide>,
      <Slide key="init" title="Weight initialization: Xavier & He">
        <Initialization />
      </Slide>,
    ],
    []
  );

  const { index, goto, next, prev, total } = useSlides(slides.length);

  return (
    <>
      <SlideDeck index={index} onIndexChange={goto} showProgress={false}>
        {slides}
      </SlideDeck>
      <Navigation index={index} total={total} onPrev={prev} onNext={next} />
    </>
  );
}
