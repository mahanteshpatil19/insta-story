import React from "react";

function StoryList({ stories, onStoryClick }) {
  return (
    <div className="story-list">
      {stories.map((story, index) => (
        <div
          key={story.id}
          className="story-avatar"
          onClick={() => onStoryClick(index)}
        >
          <img src={story.profile} alt={story.user} />
          <span>{story.user}</span>
        </div>
      ))}
    </div>
  );
}

export default StoryList;
