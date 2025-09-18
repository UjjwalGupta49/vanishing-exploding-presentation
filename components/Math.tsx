import React from "react";
import katex from "katex";

export type MathProps = {
  expression: string;
  block?: boolean;
  className?: string;
};

export function Math({ expression, block = true, className }: MathProps) {
  const html = React.useMemo(
    () =>
      katex.renderToString(expression, {
        throwOnError: false,
        displayMode: block,
        output: "html",
      }),
    [expression, block]
  );

  return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

export default Math;
