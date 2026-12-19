import LabSharing from "@/components/lab-sharing";
import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import LabForm from "@/components/lab-form";
import { labs, getLab } from "@/lib/labs";
import { getCourse, getLesson } from "@/lib/catalog";
import { canReadLesson } from "@/lib/access";
import { canPublishLessons } from "@/lib/lesson-policy";
import { assignedReviews, labsEnabled, readPortfolio, sharingGeneration } from "@/lib/portfolio";
import { currentIdentity } from "@/lib/session";

export const dynamic = "force-dynamic";
export const metadata = {robots: {index: false, follow: false}};
export default async function Portfolio({searchParams}: {searchParams: Promise<{lang?: string}>}) {
  if (!labsEnabled()) notFound();
  const language = (await searchParams).lang;
  const french = language === "fr" || (language !== "en" && (await headers()).get("accept-language")?.startsWith("fr") === true);
  const index = french ? 1 : 0;
  const label = (en: string, fr: string) => french ? fr : en;
  const identity = await currentIdentity();
  const generation = sharingGeneration();
  if (!identity) return <section className="container inner-page" lang={french ? "fr-CA" : "en"}><h1>Portfolio</h1>
    <Link href="/auth/start?next=/portfolio">{label("Sign in with TAKATAK", "Se connecter avec TAKATAK")}</Link></section>;
  let versions, assigned;
  try {
    [versions, assigned] = await Promise.all([readPortfolio(identity), canPublishLessons(identity) ? assignedReviews(identity) : []]);
  } catch {
    return <section className="container inner-page" lang={french ? "fr-CA" : "en"} role="alert"><h1>Portfolio</h1><p>{label("Your portfolio is temporarily unavailable.", "Votre portfolio est temporairement indisponible.")}</p></section>;
  }
  return <div className="container inner-page" lang={french ? "fr-CA" : "en"}>
    <nav aria-label={label("Portfolio language","Langue du portfolio")}><Link href="?lang=fr" lang="fr">Français</Link> · <Link href="?lang=en" lang="en">English</Link></nav>
    <h1>{label("My project portfolio","Mon portfolio de projets")}</h1>
    <p>{label("Use fictional examples. Only the instructor you designate can review a saved version.", "Utilisez des exemples fictifs. Seul l’enseignant que vous désignez peut évaluer une version enregistrée.")}</p>
    <a className="btn btn-outline" href="/api/portfolio" download>{label("Export all my versions and reviews (JSON)","Exporter toutes mes versions et évaluations (JSON)")}</a>
    {labs.map(lab => {
      const course = getCourse(lab.course);
      const lesson = course && getLesson(course, lab.lesson);
      if (!course || !lesson) return null;
      const history = versions.filter(v => v.lab_slug === lab.slug);
      const available = canReadLesson(course, lesson, identity);
      if (!available && !history.length) return null;
      const rubric = lab.rubric.map(row => row[index]);
      return <section key={lab.slug} className="transcript-panel">
        <Link href={`/courses/${course.slug}/${lesson.slug}`} lang="en">{course.title} · {lesson.title}</Link>
        <h2>{lab.title[index]}</h2>
        {available && <><p>{lab.brief[index]}</p><h3>{label("Assessment criteria","Critères d’évaluation")}</h3><ol>{rubric.map(c => <li key={c}>{c}</li>)}</ol>
          <LabForm key={history[0]?.revision ?? 0} french={french} lab={lab.slug} previous={history[0]?.revision ?? 0} last={history[0]?.submission ?? ""} rubric={rubric}/></>}
        {history.map(row => <details key={row.revision}><summary>Version {row.revision} · {row.created_at}</summary>
          <p style={{whiteSpace:"pre-wrap"}}>{row.submission}</p>
          {row.decision && <p>{row.decision === "accepted" ? label("Accepted","Acceptée") : label("Revision requested","Révision demandée")} · {row.scores?.join(" / ")}<br/>{row.feedback}</p>}
        {row.decision === "accepted" && <LabSharing key={generation ?? "paused"} generation={generation} lab={lab.slug} revision={row.revision} french={french}/>}
        </details>)}
      </section>;
    })}
    {assigned.length > 0 && <section className="transcript-panel"><h2>{label("Assigned reviews","Évaluations assignées")}</h2>
      {assigned.map(row => {
        const lab = getLab(row.lab_slug);
        if (!lab) return null;
        return <article key={row.id}><h3>{lab.title[index]} · Version {row.revision}</h3><p>{lab.brief[index]}</p><p style={{whiteSpace:"pre-wrap"}}>{row.submission}</p>
          <LabForm french={french} lab={lab.slug} previous={0} last="" reviewId={row.id} rubric={lab.rubric.map(r => r[index])}/></article>;
      })}
    </section>}
  </div>;
}
