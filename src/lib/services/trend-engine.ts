export function calculateTrends(currentValues: Record<string, number>, previousValues: Record<string, number> | null) {
  if (!previousValues) {
    return Object.keys(currentValues).map(key => ({
      metricName: key,
      delta: 0,
      trend: "stable" // New baseline
    }));
  }

  return Object.keys(currentValues).map(key => {
    const current = currentValues[key];
    const previous = previousValues[key];
    
    if (previous === undefined || previous === null) {
      return { metricName: key, delta: 0, trend: "stable" };
    }

    const delta = current - previous;
    let trend = "stable";
    
    // Thresholds depend on the metric, but generically:
    if (Math.abs(delta) < 2) {
      trend = "stable";
    } else if (delta > 0) {
      // For score, higher is better. For risk, higher is worse.
      // We assume metricName 'overallScore' means higher=better
      trend = key.toLowerCase().includes('score') ? "improving" : "worsening";
    } else {
      trend = key.toLowerCase().includes('score') ? "worsening" : "improving";
    }

    return {
      metricName: key,
      delta,
      trend
    };
  });
}
