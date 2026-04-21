import { useEffect } from 'react';
import { m } from 'framer-motion';

const GoogleReviews = () => {
  useEffect(() => {
    // Load Elfsight script
    const script = document.createElement('script');
    script.src = "https://elfsightcdn.com/platform.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      // Optional: Cleanup script if necessary, though usually not needed for Elfsight
      // document.body.removeChild(script);
    };
  }, []);

  return (
    <section className="w-full py-16 md:py-24 bg-white border-b border-[#E5E7EB]">
      <div className="w-full px-4 sm:px-12 md:px-16 lg:px-20 mx-auto">
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="w-full rounded-[32px] overflow-hidden"
        >
          {/* Elfsight Widget Container */}
          <div className="elfsight-app-cfa5477a-324f-4619-be76-6d13a09cb43e" data-elfsight-app-lazy></div>
        </m.div>
      </div>
    </section>
  );
};

export default GoogleReviews;
