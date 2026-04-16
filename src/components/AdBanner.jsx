
import React, { useEffect, useRef } from 'react';

const AdBanner = ({ slotId, format = 'auto', responsive = 'true', className = '', style = {} }) => {
    const adRef = useRef(null);
    const isLoaded = useRef(false);

    useEffect(() => {
        // Prevent double loading in strict mode or re-renders
        if (adRef.current && !isLoaded.current) {
            try {
                // Ensure window.adsbygoogle exists
                const ads = window.adsbygoogle || [];
                // Check if this specific ad slot is already filled to avoid "adsbygoogle.push() error: No slot size for availableWidth=0" or overlapping
                if (adRef.current.innerHTML === "") {
                    ads.push({});
                    isLoaded.current = true;
                }
            } catch (err) {
                console.error("AdSense Load Error:", err);
            }
        }
    }, []);

    // Placeholder ID - User must replace this!
    const CLIENT_ID = "ca-pub-9549986671422147";

    return (
        <div className={`w-full overflow-hidden flex justify-center items-center bg-gray-100 my-2 ${className}`} style={style}>
            <div className="text-xs text-gray-400 absolute">Advertisement</div>
            <ins
                ref={adRef}
                className="adsbygoogle"
                style={{ display: 'block', width: '100%' }}
                data-ad-client={CLIENT_ID}
                data-ad-slot={slotId}
                data-ad-format={format}
                data-full-width-responsive={responsive}
            />
        </div>
    );
};

export default AdBanner;
