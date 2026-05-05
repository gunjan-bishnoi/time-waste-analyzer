/**
 * Time Waste Analyzer - Analysis Engine
 * Provides comprehensive analysis of time allocation
 */

export const CATEGORIES = {
  PRODUCTIVE: {
    name: "Productive",
    activities: ["work", "exercise"],
    color: "#10b981",
    description: "Time spent on growth and meaningful activities",
  },
  NEUTRAL: {
    name: "Neutral",
    activities: ["sleep", "travel"],
    color: "#f59e0b",
    description: "Necessary but not growth-oriented",
  },
  WASTE: {
    name: "Waste",
    activities: ["phone"],
    color: "#ef4444",
    description: "Low-value, distracting activities",
  },
};

/**
 * Calculate comprehensive analysis of time allocation
 */
export const calculateAnalysis = (timeData) => {
  // Categorize activities
  const productive = timeData.work + timeData.exercise;
  const neutral = timeData.sleep + timeData.travel;
  const waste = timeData.phone + timeData.other; // All of "other" is considered waste

  const total = productive + neutral + waste;
  const wastedPercentage = ((waste / 24) * 100).toFixed(1);
  const productivePercentage = ((productive / 24) * 100).toFixed(1);
  const neutralPercentage = ((neutral / 24) * 100).toFixed(1);

  // Yearly projections
  const yearlyWaste = waste * 365;
  const yearlyWasteInDays = (yearlyWaste / 24).toFixed(0);
  const yearlyProductive = productive * 365;

  // Patterns and insights
  const patterns = detectPatterns(timeData, productive, waste);

  return {
    productive,
    neutral,
    waste,
    total,
    wastedPercentage,
    productivePercentage,
    neutralPercentage,
    yearlyWaste,
    yearlyWasteInDays,
    yearlyProductive,
    patterns,
  };
};

/**
 * Detect patterns in time allocation
 */
const detectPatterns = (timeData, productive, waste) => {
  const patterns = [];

  // Pattern 1: Waste exceeds productive
  if (waste > productive) {
    patterns.push({
      id: "waste_exceeds_productive",
      severity: "critical",
      message: `You're wasting ${(waste - productive).toFixed(1)}h MORE per day than you're being productive. That's a red flag.`,
      emoji: "🚨",
    });
  } else if (waste > productive * 0.5) {
    patterns.push({
      id: "high_waste_ratio",
      severity: "high",
      message: `Waste is ${((waste / productive) * 100).toFixed(0)}% of your productive time. You're leaking significant gains.`,
      emoji: "⚠️",
    });
  }

  // Pattern 2: Phone addiction
  if (timeData.phone > 3) {
    patterns.push({
      id: "phone_addiction",
      severity: "high",
      message: `${timeData.phone}h on phone daily = ${(timeData.phone * 365).toFixed(0)} hours/year. That's ${((timeData.phone * 365) / 24).toFixed(0)} full days wasted.`,
      emoji: "📱",
    });
  }

  // Pattern 3: Low productive time
  if (productive < 7) {
    patterns.push({
      id: "low_productivity",
      severity: "critical",
      message: `Only ${productive}h productive daily. Most people work 8h + exercise. You're underperforming.`,
      emoji: "📉",
    });
  } else if (productive > 12) {
    patterns.push({
      id: "overworking",
      severity: "warning",
      message: `${productive}h productive daily is excellent, but watch for burnout. Recovery time matters.`,
      emoji: "💪",
    });
  }

  // Pattern 4: Sleep analysis
  if (timeData.sleep < 6) {
    patterns.push({
      id: "insufficient_sleep",
      severity: "high",
      message: `${timeData.sleep}h sleep is dangerously low. Poor sleep tanks productivity and health.`,
      emoji: "😴",
    });
  } else if (timeData.sleep > 10) {
    patterns.push({
      id: "excessive_sleep",
      severity: "medium",
      message: `${timeData.sleep}h sleep daily. Are you avoiding something? Or just exhausted?`,
      emoji: "🛏️",
    });
  }

  // Pattern 5: Exercise
  if (timeData.exercise < 0.5) {
    patterns.push({
      id: "no_exercise",
      severity: "high",
      message: `No exercise = no energy boost. Add 30 mins daily to boost productivity.`,
      emoji: "💪",
    });
  }

  // Pattern 6: Positive pattern - good balance
  if (
    productive >= 8 &&
    productive <= 12 &&
    waste < 2 &&
    timeData.sleep >= 7 &&
    timeData.sleep <= 9
  ) {
    patterns.push({
      id: "healthy_balance",
      severity: "positive",
      message: `Great discipline! Your schedule is nearly optimal. Keep this up.`,
      emoji: "✨",
    });
  }

  return patterns;
};

/**
 * Generate dynamic insights based on analysis
 */
export const generateInsights = (timeData, analysis) => {
  const insights = [];

  // Insight 1: Waste projection
  if (analysis.waste > 0) {
    insights.push({
      title: "Yearly Waste Projection",
      value: `${analysis.yearlyWasteInDays} days`,
      detail: `That's ${analysis.yearlyWaste.toFixed(0)} hours of your life down the drain.`,
      type: "warning",
    });
  }

  // Insight 2: Productive potential
  if (analysis.waste > 1) {
    const recovery = Math.min(analysis.waste, 2); // Realistic to recover
    insights.push({
      title: "Potential Gain",
      value: `${(recovery * 365).toFixed(0)} hours/year`,
      detail: `If you cut waste by just ${recovery}h daily, you'd gain ${((recovery * 365) / 24).toFixed(0)} full days of productivity.`,
      type: "opportunity",
    });
  }

  // Insight 3: Productivity ratio
  if (analysis.productive > 0) {
    const ratio = (analysis.waste / analysis.productive).toFixed(2);
    insights.push({
      title: "Waste-to-Productive Ratio",
      value: `1:${ratio}`,
      detail:
        ratio > 1
          ? `For every hour productive, you waste ${ratio} hours. Flip this ratio.`
          : `Better than average, but still room to improve.`,
      type: analysis.waste / analysis.productive > 0.5 ? "warning" : "info",
    });
  }

  // Insight 4: Sleep impact
  if (timeData.sleep >= 7 && timeData.sleep <= 9) {
    insights.push({
      title: "Sleep Quality",
      value: "Optimal Range",
      detail: "Your sleep is in the sweet spot for recovery. Protect this.",
      type: "positive",
    });
  }

  // Insight 5: Exercise impact
  if (timeData.exercise >= 1) {
    insights.push({
      title: "Exercise Boost",
      value: `${(timeData.exercise * 365).toFixed(0)} hours/year`,
      detail: "Regular exercise compounds: better mood, energy, and focus.",
      type: "positive",
    });
  }

  return insights;
};

/**
 * Generate a persona-driven feedback message
 */
const getPersonaFeedback = (analysis) => {
  const { waste, productive, wastedPercentage } = analysis;
  
  const TONES = {
    FRIENDLY: [
      "You're doing great! Keep this balance.",
      "Consistency is your superpower. Stay on track.",
      "A well-spent day is its own reward.",
      "You've got a solid rhythm going. Nice work!"
    ],
    MOTIVATIONAL: [
      "You're capable of more. Push the boundary.",
      "One more hour of focus could change everything.",
      "Don't settle for average when legendary is possible.",
      "Small adjustments lead to massive results."
    ],
    BRUTAL: [
      "You're not busy, you're just distracted.",
      "Stop scrolling your life away. The world is moving on.",
      "While you hesitate, others are executing.",
      "You're trading your future for cheap dopamine.",
      "Your 'other' time is just a graveyard of potential."
    ]
  };

  const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

  if (waste > productive || wastedPercentage > 30) {
    return {
      tone: "brutal",
      message: getRandom(TONES.BRUTAL),
      color: "rose"
    };
  }

  if (wastedPercentage > 15 || productive < 6) {
    return {
      tone: "motivational",
      message: getRandom(TONES.MOTIVATIONAL),
      color: "amber"
    };
  }

  return {
    tone: "friendly",
    message: getRandom(TONES.FRIENDLY),
    color: "cyan"
  };
};

/**
 * Generate a bold, honest reality check message
 */
export const generateRealityCheck = (analysis, timeData) => {
  const { waste, productive, wastedPercentage } = analysis;
  const persona = getPersonaFeedback(analysis);

  // Critical reality check
  if (waste > productive) {
    return {
      severity: "critical",
      title: "🚨 WAKE UP CALL",
      message: persona.message,
      action: "Cut phone usage and increase focused work—today.",
      persona,
      bold: true,
    };
  }

  if (wastedPercentage > 30) {
    return {
      severity: "high",
      title: "⚠️ YOUR TIME IS SLIPPING",
      message: persona.message,
      action: "Stop scrolling. Start building.",
      persona,
      bold: true,
    };
  }

  if (wastedPercentage > 15) {
    return {
      severity: "medium",
      title: "⏰ TIME CHECK",
      message: persona.message,
      action: "Make one change this week.",
      persona,
      bold: true,
    };
  }

  if (wastedPercentage < 5 && productive > 10) {
    return {
      severity: "positive",
      title: "💪 YOU'RE IN THE TOP 1%",
      message: persona.message,
      action: "Sustain this. The compound effect is real.",
      persona,
      bold: false,
    };
  }

  if (productive < 6) {
    return {
      severity: "critical",
      title: "❌ NOT ENOUGH HUSTLE",
      message: persona.message,
      action: "Commit to 8 focused hours tomorrow.",
      persona,
      bold: true,
    };
  }

  // Default balanced message
  return {
    severity: "neutral",
    title: "📊 STAY AWARE",
    message: persona.message,
    action: "One day at a time.",
    persona,
    bold: false,
  };
};

/**
 * Get recommendations based on analysis
 */
export const getRecommendations = (timeData, analysis) => {
  const recommendations = [];

  // Recommendation 1: Phone
  if (timeData.phone > 2) {
    recommendations.push({
      title: "📱 Cut Phone Time",
      impact: `Save ${(timeData.phone - 1.5).toFixed(1)}h/day`,
      action: `Reduce from ${timeData.phone}h to 1.5h daily`,
      yearlyGain: `${((timeData.phone - 1.5) * 365).toFixed(0)} hours`,
      priority: "critical",
    });
  }

  // Recommendation 2: Exercise
  if (timeData.exercise < 1) {
    recommendations.push({
      title: "💪 Add Exercise",
      impact: "30% productivity boost",
      action: "Start with 30 mins daily",
      yearlyGain: `${(365 * 0.5).toFixed(0)} hours of activity`,
      priority: "high",
    });
  }

  // Recommendation 3: Sleep
  if (timeData.sleep < 7 || timeData.sleep > 9) {
    const target = 8;
    recommendations.push({
      title: "😴 Optimize Sleep",
      impact: "Better recovery and focus",
      action: `Adjust to ${target}h consistently`,
      yearlyGain: "Better mental health",
      priority: "high",
    });
  }

  // Recommendation 4: Work
  if (timeData.work < 8) {
    recommendations.push({
      title: "🎯 Deep Work Block",
      impact: `Gain ${(8 - timeData.work).toFixed(1)}h/day`,
      action: `Schedule focused 8h work block`,
      yearlyGain: `${((8 - timeData.work) * 365).toFixed(0)} hours`,
      priority: "high",
    });
  }

  return recommendations;
};
