import React from "react"

interface SplitSliderContainerProps {
  children: React.ReactNode
}

export default function SplitSliderContainer({ children }: SplitSliderContainerProps) {
  return (
    <div
      className="h-[calc(100vh_-_108px_-_120px)] overflow-y-auto snap-y snap-mandatory"
      style={{ scrollSnapType: "y mandatory" }}
    >
      {React.Children.map(children, (child) => (
        <div
          className="h-[calc(100vh_-_108px_-_120px)] w-full snap-start flex items-center justify-center px-6 md:px-12"
          style={{ scrollSnapAlign: "start" }}
        >
          {child}
        </div>
      ))}
    </div>
  )
}
