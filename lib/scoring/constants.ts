export const SCORE_QUALIFY_THRESHOLD = 60;

export const RATE_LIMIT_MAX_ATTEMPTS = 3;
export const RATE_LIMIT_WINDOW_MINUTES = 10;

export const SCORE_DEDUCTIONS = {
  belowTradeMinBudget: 20,
  justResearchingTimeline: 15,
};

export const DISPUTE_WINDOW_HOURS = 72;
/** Flag a buyer for manual review once their dispute rate crosses this share
 * of their sold leads — narrow auto-approve categories are still gameable by
 * a buyer who stalls contacting a lead until "disconnected" is plausible. */
export const DISPUTE_RATE_REVIEW_THRESHOLD = 0.3;
