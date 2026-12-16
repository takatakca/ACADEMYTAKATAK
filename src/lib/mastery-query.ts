/** Query shared with disposable PostgreSQL tests. Practice remains in the ordinary score; only attributable, independently reviewed versions qualify for mastery. */
export const examSummarySql = `SELECT a.course_slug, COUNT(*)::text AS attempts, MAX(a.points)::integer AS best_points,
  BOOL_OR(a.passed) AS passed, MAX(a.submitted_at)::text AS last_attempt,
  COALESCE(BOOL_OR(a.passed) FILTER (WHERE b.version IS NOT NULL), false) AS mastery_passed,
  COALESCE(MAX(a.points) FILTER (WHERE b.version IS NOT NULL), 0)::integer AS mastery_best_points
  FROM academy_exam_attempt a
  LEFT JOIN academy_exam_version b ON a.course_slug=b.course_slug AND a.assessment_version=b.version
    AND a.assessment_source='private_reviewed' AND b.status IN ('published','retired')
    AND b.reviewed_by IS NOT NULL AND b.reviewed_by <> b.created_by AND b.published_at IS NOT NULL
  WHERE a.master_identity_id=$1 GROUP BY a.course_slug ORDER BY a.course_slug`;
