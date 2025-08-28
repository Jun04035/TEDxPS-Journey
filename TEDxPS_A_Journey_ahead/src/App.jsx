import React, { useState, useEffect } from "react";
import LandingPage from "./LandingPage";
import scenarios from "./scenarios";

export default function App() {
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [gritScores, setGritScores] = useState({
    Growth: 0,
    Resilience: 0,
    Inclusion: 0,
    Tenacity: 0,
  });
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [index, finished]);

  const handleChoice = (grit) => {
    setGritScores({ ...gritScores, [grit]: gritScores[grit] + 1 });
    if (index + 1 < scenarios.length) setIndex(index + 1);
    else setFinished(true);
  };

  const restartGame = () => {
    setIndex(0);
    setGritScores({ Growth: 0, Resilience: 0, Inclusion: 0, Tenacity: 0 });
    setFinished(false);
    setStarted(false);
  };

  const getLowestGrit = () => {
    return Object.keys(gritScores).reduce((a, b) =>
      gritScores[a] <= gritScores[b] ? a : b
    );
  };

  const getRecommendation = () => {
    const minGrit = getLowestGrit();
    switch (minGrit) {
      case "Growth":
        return "Take a moment to celebrate your curiosity and openness to learn. Every challenge you face is an opportunity to grow, and every step forward is progress. Embrace each experience as a chance to strengthen yourself and discover new possibilities.";
      case "Resilience":
        return "Remember, it’s okay to stumble along the way. True strength lies in picking yourself up and continuing onward. Nurture your courage to recover, and trust that each setback brings you closer to becoming more resilient and capable.";
      case "Inclusion":
        return "Your journey is brighter when others are brought along. Take time to listen, share, and create space for everyone around you. By fostering connection and collaboration, you help ensure that no one is left behind, and the whole team thrives.";
      case "Tenacity":
        return "Keep moving forward with gentle determination. Even when the path feels long or difficult, your steady persistence will carry you through. Trust in your ability to stay committed, and know that every effort brings you closer to your goal.";
      default:
        return "";
    }
  };

  const getFinalSpeaker = () => {
    const minGrit = getLowestGrit();
    switch (minGrit) {
      case "Growth":
        return "Personal growth coach, author, mindfulness facilitator";
      case "Resilience":
        return "Sustainability expert, problem-solving coach, resilience trainer";
      case "Inclusion":
        return "Team-building facilitator, social psychologist, community organizer";
      case "Tenacity":
        return "Motivational speaker, endurance coach, entrepreneur";
      default:
        return "";
    }
  };

  const getFinalExperience = () => {
    const minGrit = getLowestGrit();
    switch (minGrit) {
      case "Growth":
        return "Self-discovery boardgame session, bookselling, mindfulness walks";
      case "Resilience":
        return "Entomal upcycling demo, hands-on problem-solving, mindfulness walks";
      case "Inclusion":
        return "Collaborative pixel art drawing, team boardgames, group bookselling";
      case "Tenacity":
        return "Goal-focused challenge simulations, endurance boardgame, bookselling challenges";
      default:
        return "";
    }
  };

  const getFinalAdventure = () => {
    const minGrit = getLowestGrit();
    switch (minGrit) {
      case "Growth":
        return "Explore, reflect, and discover hidden talents on your journey.";
      case "Resilience":
        return "Embrace setbacks as stepping stones and keep moving forward.";
      case "Inclusion":
        return "Connect, collaborate, and make every team member feel valued.";
      case "Tenacity":
        return "Stay determined, focus on your goals, and persist through challenges.";
      default:
        return "";
    }
  };

  const progressPercent = Math.round((index / scenarios.length) * 100);

  if (!started) return <LandingPage onStart={() => setStarted(true)} />;

  return (
    <div className="max-w-4xl mx-auto p-4">
      {!finished ? (
        <div>
          {/* Scenario title & description */}
          <h2 className="text-2xl font-semibold mb-2">
            {scenarios[index].title}
          </h2>
          <p className="mb-6 text-lg">{scenarios[index].description}</p>

          {/* Choice cards */}
          <div className="flex flex-wrap justify-between gap-4">
            {scenarios[index].choices.map((choice, i) => (
              <div
                key={i}
                onClick={() => handleChoice(choice.grit)}
                className="flex-1 min-w-[45%] bg-gray-100 p-6 rounded-lg shadow-md cursor-pointer text-center hover:scale-105 hover:shadow-lg transition"
              >
                {choice.text}
              </div>
            ))}
          </div>

          {/* Progress Bar */}
          <div className="mt-6 h-4 bg-gray-200 rounded-full">
            <div
              className="h-4 bg-green-500 rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
        </div>
      ) : (
        <div className="text-center">
          {/* Master Shifu encouragement */}
          <h2 className="text-3xl font-bold mb-6">
            🌟 Parting Encouragement from Master Shifu 🌟
          </h2>
          <p className="mb-8">{getRecommendation()}</p>

          {/* Final Recommendation Boxes */}
          <h3 className="text-2xl font-semibold mb-4">
            🎯 Final Recommendation
          </h3>
          <div className="flex flex-col md:flex-row gap-6 justify-center">
            {/* Speaker Box */}
            <div className="flex-1 bg-blue-100 p-6 rounded-xl shadow-md">
              <h4 className="text-xl font-semibold mb-2">🎤 Speaker</h4>
              <p className="text-gray-800">{getFinalSpeaker()}</p>
            </div>

            {/* Experience Box */}
            <div className="flex-1 bg-green-100 p-6 rounded-xl shadow-md">
              <h4 className="text-xl font-semibold mb-2">🎨 Experience</h4>
              <p className="text-gray-800">{getFinalExperience()}</p>
            </div>

            {/* Adventure Box */}
            <div className="flex-1 bg-yellow-100 p-6 rounded-xl shadow-md">
              <h4 className="text-xl font-semibold mb-2">🗺️ Adventure</h4>
              <p className="text-gray-800">{getFinalAdventure()}</p>
            </div>
          </div>

          {/* Restart button */}
          <button
            onClick={restartGame}
            className="mt-8 px-6 py-3 bg-orange-500 text-white rounded-lg font-semibold hover:bg-orange-600 transition"
          >
            Restart Journey
          </button>
        </div>
      )}
    </div>
  );
}
