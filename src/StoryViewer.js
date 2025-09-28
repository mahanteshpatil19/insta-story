import React, { useState, useEffect, useRef } from "react";

function StoryViewer({ stories, startIndex, onClose }) {
  const [currentIndex, setCurrentIndex] = useState(startIndex);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef(null);
  const videoRef = useRef(null);

  const currentStory = stories[currentIndex];
  console.log("Current story:", currentStory);

  useEffect(() => {
    setProgress(0);

    // Try to force video play especially when story changes
    if (currentStory.type === "video" && videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.play().catch((err) => {
        console.warn("Autoplay failed:", err);
      });
    }

    timerRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          handleNext();
          return 0;
        }
        return prev + 2;
      });
    }, 100);

    return () => clearInterval(timerRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndex]);

  const handlePrev = () => {
    setProgress(0);
    setCurrentIndex((i) => (i > 0 ? i - 1 : i));
  };

  const handleNext = () => {
    setProgress(0);
    setCurrentIndex((i) =>
      i < stories.length - 1 ? i + 1 : (onClose(), i)
    );
  };

  return (
    <div className="story-viewer">
      <div className="progress-bar">
        {stories.map((_, i) => (
          <div
            key={i}
            className={`progress-segment ${i < currentIndex ? "done" : ""}`}
          >
            {i === currentIndex && (
              <div
                className="progress-fill"
                style={{ width: `${progress}%` }}
              ></div>
            )}
          </div>
        ))}
      </div>

      <div className="story-header">
        {currentStory.profile && (
          <img
            src={currentStory.profile}
            alt={currentStory.user}
            className="profile-pic"
          />
        )}
        <span className="username">{currentStory.user}</span>
      </div>

      <div className="story-content">
        {currentStory.type === "image" ? (
          <img src={currentStory.url} alt="" />
        ) : (
          <video
            ref={videoRef}
            src={currentStory.url}
            autoPlay
            muted
            playsInline
            loop
            style={{ maxHeight: "80%", borderRadius: "10px", objectFit: "cover" }}
          />
        )}
      </div>

      <div className="tap-zones">
        <div className="tap-left" onClick={handlePrev}></div>
        <div className="tap-right" onClick={handleNext}></div>
      </div>

      <button className="close-btn" onClick={onClose}>
        ✕
      </button>
    </div>
  );
}

export default StoryViewer;
