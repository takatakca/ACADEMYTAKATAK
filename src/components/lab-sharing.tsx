"use client";
import { useState } from "react";

export default function LabSharing({lab, revision, french}: {lab:string; revision:number; french:boolean}) {
  const [consent,setConsent] = useState(false);
  const [busy,setBusy] = useState(false);
  const [link,setLink] = useState("");
  const [status,setStatus] = useState("");
  async function update(action: "share" | "revoke") {
    setBusy(true);
    setStatus("");
    try {
      const response = await fetch("/api/portfolio/share", {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({lab,revision,action,consent})});
      if (!response.ok) throw new Error();
      const data = await response.json();
      setLink(data.path ? new URL(data.path, window.location.origin).href : "");
      setConsent(false);
      setStatus(action === "revoke" ? (french ? "Lien révoqué." : "Link revoked.") : (french ? "Lien valide pendant sept jours." : "Link valid for seven days."));
    } catch { setStatus(french ? "Modification non confirmée." : "Change could not be confirmed."); }
    finally { setBusy(false); }
  }
  return <div className="workbook-form"><label><input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)}/>
    {french ? "J’autorise toute personne qui détient le lien à lire le texte de cette version pendant sept jours." : "I allow anyone with the link to read this version’s text for seven days."}</label>
    <button className="btn btn-outline" disabled={busy || !consent} onClick={()=>update("share")}>{french ? "Créer ou remplacer le lien" : "Create or replace link"}</button>
    <button className="btn btn-outline" disabled={busy} onClick={()=>update("revoke")}>{french ? "Révoquer le lien" : "Revoke link"}</button>
    {link && <input readOnly aria-label={french ? "Lien de partage" : "Share link"} value={link} onFocus={e=>e.target.select()}/>}
    <span role="status">{status}</span></div>;
}
