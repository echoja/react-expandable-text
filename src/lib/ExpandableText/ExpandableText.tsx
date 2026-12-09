"use client";

import {useEffect, useRef, useState} from "react";

export type ExpandableTextProps = {
  content: string;
  lineClamp?: number;
};

export const ExpandableText: React.FC<ExpandableTextProps> = ({content, lineClamp = 2}) => {
  const pRef = useRef<HTMLParagraphElement>(null);
  const [lineHeight, setLineHeight] = useState<number | null>(null);
  const [fullHeight, setFullHeight] = useState(0);
  const [expanding, setExpanding] = useState(false);
  const originalRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const observer = new ResizeObserver(() => {
      if (!pRef.current) {
        return;
      }
      setLineHeight(parseFloat(getComputedStyle(pRef.current).lineHeight));
      setFullHeight(originalRef.current?.scrollHeight ?? 0);
    });

    if (pRef.current) {
      observer.observe(pRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [content, lineClamp]);

  const maxHeight = lineHeight ? lineHeight * lineClamp : undefined;

  const isOverflown = maxHeight !== undefined && fullHeight > maxHeight;

  const handleButtonClick = () => {
    setExpanding((prev) => !prev);
  };

  return (
    <>
      <p className="h-0 overflow-hidden" ref={originalRef}>
        {content}
      </p>

      <p
        ref={pRef}
        className="relative overflow-hidden"
        style={{maxHeight: expanding ? undefined : maxHeight}}>
        {content}
        {!isOverflown ? null : !expanding ? (
          <button
            className="text-primary absolute right-0 bottom-0 z-1 block bg-linear-to-r from-transparent via-white via-40% to-white pl-8 hover:underline"
            onClick={handleButtonClick}>
            더보기
          </button>
        ) : (
          <button className="text-primary ml-0.5 hover:underline" onClick={handleButtonClick}>
            접기
          </button>
        )}
      </p>
    </>
  );
};
