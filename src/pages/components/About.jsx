import React from "react";
import "../../index.css";
const AboutPage = () => {
  return (
    <div className="w-full min-h-[120vh] px-6 py-12 flex justify-center items-start  overflow-hidden">
      <div className="w-full max-w-[1350px]">

        {/* Header */}
        <div className="mb-12" style={{ marginBottom: "3rem" }}>
          <h1 className="hero-title"><span>About Our</span><span className="highlight">Platform.</span></h1>
          <p className="mt-3 text-about-msg text-lg">
            A next-generation ride management system focused on real-time dispatch,
            offline safety, and reliable transport infrastructure.
          </p>
        </div>

        {/* Vision */}
        <section>
          <h2 className="about-heading">Our Vision</h2>
          <p className="mt-2 text-about-msg about-copy">
            To build a secure, intelligent, and resilient ride platform that works
            even in unstable network conditions while ensuring safety for both riders
            and drivers.
          </p>
        </section>

        {/* Core System */}
        <section>
          <h2 className="about-heading">Core Platform Features</h2>
          <ul className="about-list mt-3 list-disc pl-6">
            <li>Real-time ride booking and dispatch system</li>
            <li>Live GPS tracking of drivers and riders</li>
            <li>Instant ride acceptance and trip lifecycle management</li>
            <li>Dynamic fare calculation system</li>
            <li>Driver availability (online/offline status)</li>
          </ul>
        </section>

        {/* Safety Features */}
        <section>
          <h2 className="about-heading">Safety & Offline Security Layer</h2>
          <ul className="about-list list-disc mt-3 pl-6">
            <li>Offline SOS emergency system (SMS fallback)</li>
            <li>Automatic emergency packet (ride + driver details saved locally)</li>
            <li>Trip check-in timer for passenger safety</li>
            <li>Route deviation detection and alerts</li>
            <li>Emergency contact notification system</li>
            <li>Driver breakdown / vehicle issue transfer system</li>
            <li>Continuous trip logging even during network loss</li>
          </ul>
        </section>


   

      </div>
    </div>
  );
};

export default AboutPage;