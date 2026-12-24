"use client";
import { useState } from "react";

type Props = {lab:string; revision:number; french:boolean; generation:string|null};
export default function LabSharing({lab, revision, french, generation}: Props) {
  const [consent,setConsent] = useState(false);
  const [busy,setBusy] = useState(false);
  const [link,setLink] = useState("");
  const [status,setStatus] = useState("");
  async function update(action: "share" | "revoke") {
    if (busy || (action === "share" && (!generation || !consent))) return;
    setBusy(true);
    setStatus("");
    setLink("");
    setConsent(false);
    try {
      const body = action === "share" ? {lab,revision,action,consent,generation} : {lab,revision,action};
      const response = await fetch("/api/portfolio/share", {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(body)});
      if (response.status === 409 && action === "share") {
        setStatus(french ? "Le partage a changé. Rechargez la page et confirmez à nouveau." : "Sharing has changed. Reload the page and confirm again.");
        return;
      }
      if (!response.ok) throw new Error();
      const data = await response.json();
      setLink(data.path ? new URL(data.path, window.location.origin).href : "");
      setStatus(action === "revoke" ? (french ? "Lien révoqué." : "Link revoked.") : (french ? "Lien valide pendant sept jours." : "Link valid for seven days."));
    } catch { setStatus(french ? "Modification non confirmée." : "Change could not be confirmed."); }
    finally { setBusy(false); }
  }
  return <div className="workbook-form">
    {generation ? <>
      <label><input type="checkbox" checked={consent} disabled={busy} onChange={e=>setConsent(e.target.checked)}/>
      {french ? "J’autorise toute personne qui détient le lien à lire le texte de cette version pendant sept jours." : "I allow anyone with the link to read this version’s text for seven days."}</label>
      <button type="button" className="btn btn-outline" disabled={busy || !consent} onClick={()=>update("share")}>{french ? "Créer ou remplacer le lien" : "Create or replace link"}</button>
    </> : <p>{french ? "Partage suspendu. Vous pouvez révoquer un ancien lien." : "Sharing is paused. You can still revoke an earlier link."}</p>}
    <button type="button" className="btn btn-outline" disabled={busy} onClick={()=>update("revoke")}>{french ? "Révoquer le lien" : "Revoke link"}</button>
    {generation && link && <input readOnly aria-label={french ? "Lien de partage" : "Share link"} value={link} onFocus={e=>e.target.select()}/>}
    <span role="status">{status}</span></div>;
}
