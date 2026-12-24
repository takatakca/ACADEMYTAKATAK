/** Migration 002 bounds each field separately. Keep every attempt in history and
 * rate limits, but credit only grades consistent with the five-question rubric. */
export const consistentGradeSql = `a.question_count=5 AND a.correct_answers BETWEEN 0 AND 5
  AND a.points=a.correct_answers*20 AND a.passed=(a.correct_answers>=4)`;

export const examSummarySql = `SELECT a.course_slug, COUNT(*)::text AS attempts,
  COALESCE(MAX(a.points) FILTER (WHERE a.consistent),0)::integer AS best_points,
  COALESCE(BOOL_OR(a.passed) FILTER (WHERE a.consistent),false) AS passed,
  MAX(a.submitted_at)::text AS last_attempt,
  COALESCE(BOOL_OR(a.passed) FILTER (WHERE b.version IS NOT NULL), false) AS mastery_passed,
  COALESCE(MAX(a.points) FILTER (WHERE b.version IS NOT NULL), 0)::integer AS mastery_best_points
  FROM (SELECT a.*, (${consistentGradeSql}) AS consistent FROM academy_exam_attempt a
        WHERE a.master_identity_id=$1) a
  LEFT JOIN academy_exam_version b ON a.consistent AND a.course_slug=b.course_slug AND a.assessment_version=b.version
    AND a.assessment_source='private_reviewed' AND b.status IN ('published','retired')
    AND b.reviewed_by IS NOT NULL AND b.reviewed_by <> b.created_by AND b.published_at IS NOT NULL
  GROUP BY a.course_slug ORDER BY a.course_slug`;
