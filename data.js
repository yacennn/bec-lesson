const VIDEO_ID = "";
const PAIRS = [
  [
    "Your music is very loud at night. Could you turn it down?",
    "Sorry! I'm having a small party tonight, but I'll lower the music.",
  ],
  [
    "Your dog keeps barking very early. I can't sleep well.",
    "I'm sorry about that. I'll try to keep the dog inside at night.",
  ],
  [
    "There is a bad smell coming from your apartment sometimes.",
    "Oh, I didn't realize that. I'll check the problem.",
  ],
  [
    "Could you please stop parking in front of my garage?",
    "I'm really sorry. I'll park somewhere else from now on.",
  ],
  [
    "The washing machine is very loud every evening. Can you do the laundry earlier?",
    "Of course. I will try to finish before 8 p.m.",
  ],
];
const TALK = [
  ["Customer", "Excuse me. Could I tell you something about my food?"],
  ["Waiter", "Of course. What's the problem?"],
  ["Customer", "My chicken pasta is cold and the chicken looks a little undercooked."],
  ["Waiter", "I'm very sorry about that. That shouldn't happen. Let me take it back to the kitchen."],
  ["Customer", "Thank you."],
  ["Waiter", "Would you like the same dish again or something different?"],
  ["Customer", "The same dish is fine, but please make sure it's cooked well."],
  ["Waiter", "No problem. I'll tell the chef. Thank you for your patience."],
  ["Customer", "Thanks for helping."],
  ["Waiter", "While you wait, can I offer you a free drink? Maybe a soft drink or some water?"],
  ["Customer", "A glass of water would be great. Thank you."],
  ["Waiter", "Of course. I'll bring that right away."],
  ["Waiter", "Here is your new chicken pasta. Could you check if it's okay now?"],
  ["Customer", "Yes, it's hot and tastes good now."],
  ["Waiter", "Wonderful. We also removed it from your bill."],
  ["Customer", "Oh, thank you very much."],
  ["Waiter", "You're welcome. Enjoy the rest of your meal."],
];
const QUIZ = [
  {
    q: "What was wrong with the pasta?",
    o: ["It was too spicy", "It was cold", "It was expensive"],
    a: 1,
    after: 2,
    time: 20,
  },
  { q: "The customer asked for a different dish.", o: ["True", "False"], a: 1, after: 6, time: 40 },
  {
    q: "The waiter offered a free ___.",
    o: ["dessert", "drink", "table"],
    a: 1,
    after: 9,
    time: 55,
  },
  {
    q: "What did the waiter offer the customer?",
    o: ["A dessert", "A free drink", "Another table"],
    a: 1,
    after: 10,
    time: 65,
  },
  { q: "The chicken pasta was ___.", o: ["cold", "salty", "burnt"], a: 0, after: 13, time: 80 },
  {
    q: "What happened at the end?",
    o: ["The customer left angry", "The food stayed cold", "The dish was removed from the bill"],
    a: 2,
    after: 14,
    time: 90,
  },
  {
    q: "The waiter listened politely and solved the problem.",
    o: ["True", "False"],
    a: 0,
    after: 16,
    time: 100,
  },
];
const VOCAB = [
  ["🥩", "undercooked", "not cooked enough"],
  ["🍝", "dish", "a type of prepared food"],
  ["🍳", "kitchen", "the place where food is cooked"],
  ["👨‍🍳", "chef", "the main cook in a restaurant"],
  ["⏳", "patience", "waiting calmly"],
  ["🤲", "offer", "to give something"],
  ["🥤", "free drink", "a drink with no cost"],
  ["🧾", "bill", "the paper showing the total cost"],
  ["🚫", "remove from the bill", "not charge money for something"],
  ["✅", "make sure", "check carefully"],
];
const PHRASES = {
  Apologizing: [
    "I'm very sorry for the inconvenience.",
    "I apologize for the mistake.",
    "That's our fault.",
    "I'm sorry we didn't meet your expectations.",
    "Please accept our apologies.",
  ],
  "Accepting an apology": [
    "That's okay.",
    "Thank you.",
    "I appreciate your apology.",
    "It's alright.",
    "No worries.",
  ],
  "Refusing an apology": [
    "I'm still not happy with this.",
    "That's not acceptable.",
    "I don't think that's enough.",
    "I would like a better solution.",
    "I'm disappointed.",
  ],
};
const SENTENCES = [
  "This dish is too spicy.",
  "There's a mistake with my order.",
  "The chicken sandwich is too spicy.",
  "The food is completely cold.",
  "The steak is overcooked.",
  "The steak is undercooked.",
  "This is the wrong order.",
];
