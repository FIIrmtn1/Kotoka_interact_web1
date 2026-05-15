/**
 * Manages the state and logic for Koko's personality.
 */
export const personalityEngine = {
  getGreeting: (timeOfDay: Date) => {
    const hour = timeOfDay.getHours();
    if (hour < 12) return "Good morning! Ready to snap some words?";
    if (hour < 18) return "Good afternoon! What's the context today?";
    return "Good evening! Let's review what we learned.";
  },
  
  getFeedback: (interactionType: string) => {
    switch(interactionType) {
      case 'snap': return "Got it! Context is everything.";
      case 'deploy': return "Perfect usage! You're becoming an expert.";
      default: return "I'm here if you need me.";
    }
  }
};
