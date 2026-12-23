import React from "react";

export default function PageLoader() {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-page overflow-hidden">

      {/* Background glow */}

      {/* Center Content */}
      <div className="relative flex flex-col items-center gap-5 sm:p-4 sm:p-6 lg:p-8">

        {/* Logo / Text */}
        <div className="relative text-2xl sm:text-3xl md:text-4xl text-ink overflow-hidden">
          
          {/* Text */}
          <span className="relative z-10">VitalHawks</span>

          {/* Glow Sweep */}
          <span className="absolute inset-0 animate-[loaderSweep_2s_linear_infinite]"></span>
        </div>

        {/* Loading Line */}
        <div className="w-40 h-[2px] bg-surface overflow-hidden rounded-full">
          <div className="h-full w-1/2 bg-call hover:bg-call-deep animate-[loadingBar_1.5s_ease-in-out_infinite]"></div>
        </div>

        {/* Small text */}
        <p className="text-xs text-soft ">
          Loading VitalHawks
        </p>

      </div>
    </div>
  );
}