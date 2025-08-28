const scenarios = [
  {
    title: "The Armory: Choosing Your Weapon",
    description:
      "Before the journey, you must choose your weapon. Will you pick a familiar tool that you can wield with confidence, or dare to try something new to discover hidden strengths?",
    choices: [
      {
        text: "Maybe trying something new will teach me more about myself…",
        grit: "Growth",
      },
      {
        text: "I’ll stick with what I know; I need to be steady and ready.",
        grit: "Tenacity",
      },
    ],
  },
  {
    title: "Assembling Your Allies",
    description:
      "A strong adventurer knows the value of companions. Who will you bring along on this journey?",
    choices: [
      {
        text: "I wonder what I could learn from someone so different from me…",
        grit: "Inclusion",
      },
      {
        text: "I should pick someone reliable—I can’t face challenges alone.",
        grit: "Resilience",
      },
    ],
  },
  {
    title: "Crafting the Team Banner",
    description:
      "Your banner will represent your team’s spirit. Will you include everyone’s ideas or focus on lessons you’ve learned so far?",
    choices: [
      {
        text: "Including everyone’s ideas might make it feel like a true team effort…",
        grit: "Inclusion",
      },
      {
        text: "Maybe I should focus on our lessons so far; that feels meaningful.",
        grit: "Growth",
      },
    ],
  },
  {
    title: "Plotting the Path Ahead",
    description:
      "The path forward can be safe but slow, or risky yet swift. Which will you choose?",
    choices: [
      {
        text: "Safer might be wise… I can handle setbacks and still keep moving forward.",
        grit: "Resilience",
      },
      {
        text: "The tougher path… I think I’m ready to push myself and see it through.",
        grit: "Tenacity",
      },
    ],
  },
  {
    title: "Studying the Goblin Threat",
    description:
      "Knowledge is your ally. Should your team study the goblin together or individually?",
    choices: [
      {
        text: "If we study together, maybe we’ll see things I couldn’t notice alone.",
        grit: "Inclusion",
      },
      {
        text: "I’ll take time to study this on my own… I want to grow stronger in my understanding.",
        grit: "Growth",
      },
    ],
  },
  {
    title: "Helping a Hesitant Companion",
    description:
      "One of your teammates seems hesitant. What’s the best way to support them?",
    choices: [
      {
        text: "I hope I can help them find their footing… we’re stronger together.",
        grit: "Inclusion",
      },
      {
        text: "I’ll guide them gently so we can get back on track without losing momentum.",
        grit: "Resilience",
      },
    ],
  },
  {
    title: "The Night Before Departure",
    description:
      "The night before your journey, words carry power. What will you say to your team?",
    choices: [
      {
        text: "I want them to feel steady… no matter the obstacles, we keep moving.",
        grit: "Tenacity",
      },
      {
        text: "I hope they see that every challenge can teach us something new.",
        grit: "Growth",
      },
    ],
  },
  {
    title: "Final Preparations at Dawn",
    description:
      "The last moments before departure are precious. How will you use this time?",
    choices: [
      {
        text: "If everyone contributes their best, we’ll all feel ready and connected.",
        grit: "Inclusion",
      },
      {
        text: "I’ll focus on preparing myself fully… maybe that will give the team confidence too.",
        grit: "Resilience",
      },
    ],
  },
];

export default scenarios;
