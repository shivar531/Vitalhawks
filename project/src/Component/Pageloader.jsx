import React from "react";

// Shown only if a page's code is still downloading after a click. Kept quiet on
// purpose: no full-screen cover. The build checks for the words below.
export default function PageLoader() {
  return (
    <p role="status" className="pt-40 text-center text-soft">
      Loading VitalHawks
    </p>
  );
}
