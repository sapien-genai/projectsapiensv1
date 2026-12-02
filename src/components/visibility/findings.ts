import type { ReportPreview } from '../../../supabase/functions/visibility-report/core/types';

/** Thresholds match the evidence table: 80 and above is "Identified the business", 20 to 79 is "Partial identification". */
const IDENTIFIED = 80, PARTIAL = 20;

/** Plain-language reading of a report preview: who recognized the business, and how often it came up unprompted. */
export function summarize(preview: ReportPreview) {
  const tested = preview.assistants.filter(a => !a.failed);
  const assessed = tested.filter(a => a.scores.recognition !== null);
  const identified = assessed.filter(a => a.scores.recognition! >= IDENTIFIED).length;
  const partial = assessed.filter(a => a.scores.recognition! >= PARTIAL && a.scores.recognition! < IDENTIFIED).length;
  const counted = tested.filter(a => a.discoveryAnswers !== undefined);
  const mentions = counted.reduce((sum, a) => sum + (a.mentions ?? 0), 0);
  const answers = counted.reduce((sum, a) => sum + (a.discoveryAnswers ?? 0), 0);
  let headline: string;
  if (!tested.length) headline = 'The assistants could not be tested this time.';
  else if (!assessed.length) headline = answers ? `Your business came up in ${mentions} of ${answers} category answers.` : 'Answers were collected, but there was not enough to assess them.';
  else if (!identified && !partial) headline = 'The assistants did not clearly recognize your business by name.';
  else if (!answers) headline = identified ? 'The assistants know who you are.' : 'The assistants partly recognize your business.';
  else if (mentions) headline = `${identified ? 'The assistants know who you are' : 'The assistants partly recognize you'}, and brought you up unprompted in ${mentions} of ${answers} category answers.`;
  else headline = `${identified ? 'The assistants know who you are' : 'The assistants partly recognize you'}. They are not yet bringing you up on their own.`;
  return { tested: tested.length, assessed: assessed.length, identified, partial, mentions, answers, headline };
}
