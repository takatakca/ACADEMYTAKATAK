"use client";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

type Props = { french: boolean; lab: string; previous: number; last: string; reviewId?: string; rubric: string[] };
export default function LabForm({french, lab, previous, last, reviewId, rubric}: Props) {
  const router = useRouter();
  const [busy,setBusy] = useState(false);
  const [message,setMessage] = useState("");
  const label = (en: string, fr: string) => french ? fr : en;
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const data = new FormData(event.currentTarget);
    const payload = reviewId ? {
      id: reviewId, decision: data.get("decision"), feedback: data.get("answer"),
      scores: rubric.map((_,i) => Number(data.get("score"+i))),
    } : {lab, previous, submission: data.get("answer"), reviewer: String(data.get("reviewer") || "").trim() || null};
    setBusy(true);
    try {
      const response = await fetch(reviewId ? "/api/portfolio/review" : "/api/portfolio", {
        method: "POST", headers: {"Content-Type":"application/json"}, body: JSON.stringify(payload),
      });
      if (response.ok) {
        setMessage(label("Saved.", "Enregistré."));
        router.refresh();
      } else {
        setMessage(response.status === 409 ? label("A newer record exists. Reload before saving.", "Une version plus récente existe. Rechargez la page avant d’enregistrer.") :
          label("Could not save. Check your sign-in and try again.", "Échec de l’enregistrement. Vérifiez votre connexion et réessayez."));
      }
    } catch { setMessage(label("Connection interrupted. Reload to check the saved record.", "Connexion interrompue. Rechargez la page pour vérifier l’enregistrement.")); }
    finally { setBusy(false); }
  }
  return <form onSubmit={submit} className="workbook-form">
    <label>{reviewId ? label("Feedback","Commentaires") : label("Your project","Votre projet")}
      <textarea name="answer" defaultValue={last} rows={6} maxLength={reviewId ? 2000 : 4000} required/></label>
    {reviewId ? <>
      <p>{label("Score each criterion from 0 (missing) to 2 (demonstrated).","Notez chaque critère de 0 (absent) à 2 (démontré).")}</p>
      {rubric.map((criterion,i) => <label key={criterion}>{criterion} <select name={"score"+i} required defaultValue=""><option value="" disabled>—</option>{[0,1,2].map(v=><option key={v}>{v}</option>)}</select></label>)}
      <label>{label("Decision","Décision")} <select name="decision"><option value="revise">{label("Request revision","Demander une révision")}</option><option value="accepted">{label("Accept","Accepter")}</option></select></label>
    </> : <label>{label("Optional reviewer · Enter your instructor’s confirmed TAKATAK ID to give them access to this version.","Révision facultative · Entrez l’identifiant TAKATAK confirmé de votre enseignant pour lui donner accès à cette version.")}
      <input name="reviewer" maxLength={150}/></label>}
    <button disabled={busy || (!reviewId && previous >= 100)} className="btn btn-primary">{reviewId ? label("Submit review","Remettre l’évaluation") : label("Save a new version","Enregistrer une nouvelle version")}</button>
    <span role="status">{message}</span>
  </form>;
}
