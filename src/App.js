import React, { useState, useEffect } from "react";
import StoryList from "./StoryList";
import StoryViewer from "./StoryViewer";
import "./styles.css";

function App() {
  const [stories, setStories] = useState([]);
  const [activeStory, setActiveStory] = useState(null);

  useEffect(() => {
    fetch("/stories.json")
      .then((res) => res.json())
      .then((data) => setStories(data))
      .catch((err) => {
        console.error("Failed to load stories.json:", err);
      });
  }, []);

  return (
    <div className="app">
      <StoryList stories={stories} onStoryClick={setActiveStory} />
      {activeStory !== null && (
        <StoryViewer
          stories={stories}
          startIndex={activeStory}
          onClose={() => setActiveStory(null)}
        />
      )}
    </div>
  );
}

export default App;
