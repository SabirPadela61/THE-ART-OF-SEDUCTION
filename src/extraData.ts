export const historicalSeducers = [
  {
    name: "Cleopatra",
    title: "The Siren of the Nile",
    description: "She used her voice, her theatrical entrances, and her deep understanding of male psychology to conquer the most powerful men of Rome.",
    tactic: "Theatrical Entrances & Intellectual Charm",
    image: "https://picsum.photos/seed/cleopatra-glamour/400/300"
  },
  {
    name: "Giacomo Casanova",
    title: "The Ideal Lover",
    description: "He didn't just seduce women; he made them feel like they were the only person in the world. He was a master of adaptation.",
    tactic: "Extreme Attentiveness & Adaptation",
    image: "https://picsum.photos/seed/dashing-gentleman/400/300"
  },
  {
    name: "Marilyn Monroe",
    title: "The Natural",
    description: "She combined childlike vulnerability with intense sexuality, creating a 'Natural' aura that was impossible to resist.",
    tactic: "Vulnerability & Sexual Aura",
    image: "https://picsum.photos/seed/marilyn-glamour/400/300"
  },
  {
    name: "Napoleon Bonaparte",
    title: "The Charismatic",
    description: "His confidence and vision created a 'Charismatic' aura that led men to follow him into certain death.",
    tactic: "Visionary Confidence",
    image: "https://picsum.photos/seed/powerful-leader/400/300"
  }
];

export const glossaryTerms = [
  {
    term: "Coquette",
    definition: "A person who promises a lot but delivers little, keeping the victim in a state of constant hope and frustration."
  },
  {
    term: "Dandy",
    definition: "A person who creates a unique, often slightly feminine or unconventional style that fascinates and confuses others."
  },
  {
    term: "The Cold Aura",
    definition: "A state of detachment that makes others want to win your approval and warmth."
  },
  {
    term: "Disenchantment",
    definition: "The final stage where the seducer reveals their true self, often leading to the victim's disillusionment."
  },
  {
    term: "The Hook",
    definition: "The initial action or trait that captures the victim's attention and creates a sense of curiosity."
  }
];

export const antiSeducerTraits = [
  {
    trait: "The Brute",
    description: "Lacks patience and subtlety. They try to force their way, which is the opposite of seduction.",
    defense: "Recognize their impatience and do not let them rush you. Create distance."
  },
  {
    trait: "The Moralizer",
    description: "Always judging others and trying to make them feel guilty.",
    defense: "Do not defend yourself. Their power comes from your guilt. Ignore their judgments."
  },
  {
    trait: "The Tightwad",
    description: "Stingy with money and emotions. Seduction requires generosity.",
    defense: "Notice their lack of giving early on. A tightwad will never provide the emotional depth needed."
  }
];

export const socialScenarios = [
  {
    id: 1,
    title: "The First Meeting",
    context: "You are at a high-end gallery. You see someone interesting looking at a painting.",
    options: [
      { text: "Approach and give a complex intellectual critique of the art.", result: "Too intense. You might seem like a 'Moralizer' or a bore.", correct: false },
      { text: "Stand near them, look at the art, and let out a small, mysterious sigh.", result: "Perfect. You create curiosity without being intrusive. (Step 1: Choose the Right Victim)", correct: true },
      { text: "Ask them for their phone number immediately.", result: "The 'Brute' approach. Seduction is a slow game.", correct: false }
    ]
  },
  {
    id: 2,
    title: "The Second Date",
    context: "The conversation is going well. You want to deepen the connection.",
    options: [
      { text: "Talk about your ex-partners and how much you've suffered.", result: "Too much vulnerability too soon. You seem needy.", correct: false },
      { text: "Listen intently, then mention a small, intriguing secret about yourself.", result: "Excellent. You create a 'Shared Secret' and deepen the mystery. (Step 6: Master the Art of Insinuation)", correct: true },
      { text: "Keep the conversation strictly professional and safe.", result: "Boring. Seduction requires a hint of danger or playfulness.", correct: false }
    ]
  }
];
