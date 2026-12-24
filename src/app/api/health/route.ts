import { identityBridgeConfigured } from "@/lib/bridge-config";
import { servedCommit } from "@/lib/release";
import { NextResponse } from "next/server";
export const dynamic="force-dynamic";
export const runtime="nodejs";
export async function GET(){
  const configured=identityBridgeConfigured(process.env);
  return NextResponse.json({
    service:"takatak-academy",status:"running",commit:await servedCommit(),
    takatakAuthBridge:configured?"configured":"not_configured",
    learningDatabase:process.env.DATABASE_URL?"configured":"not_configured",
    paymentAuthority:"TAKATAK-V1 (not enabled here)"
  },{headers:{"Cache-Control":"no-store"}});
}
