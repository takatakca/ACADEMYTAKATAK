import { BodyTooLargeError, isJsonMediaType, readBoundedUtf8Body } from "@/lib/request-body";
import { NextRequest,NextResponse } from "next/server";
import {currentIdentity} from "@/lib/session";
import {getCourse,getLesson} from "@/lib/catalog";
import {canWriteLessons,canPublishLessons,validLessonRevision} from "@/lib/lesson-policy";
import {draftLessonRevision,listLessonRevisions,hasLessonRevisionSchema} from "@/lib/lesson-revisions";
import {isSameWriteOrigin} from "@/lib/request-origin";

export const dynamic="force-dynamic";export const runtime="nodejs";
const json=(body:object,status:number)=>NextResponse.json(body,{status,headers:{"Cache-Control":"private, no-store"}});
function validLocation(course:unknown,lesson:unknown):course is string{
 return typeof course==="string"&&typeof lesson==="string"&&
  !!(getCourse(course)&&getLesson(getCourse(course)!,lesson));
}
export async function GET(request:NextRequest){
 const identity=await currentIdentity();
 if(!canWriteLessons(identity)&&!canPublishLessons(identity))return json({ok:false,error:"staff_access_required"},403);
 const course=request.nextUrl.searchParams.get("course");
 const lesson=request.nextUrl.searchParams.get("lesson");
 if(!validLocation(course,lesson))return json({ok:false,error:"not_found"},404);
 try{
  if(!await hasLessonRevisionSchema())return json({ok:false,error:"migration_required"},503);
  const revisions=await listLessonRevisions(course,lesson!);
  return json({ok:true,revisions},200);
 }catch{return json({ok:false,error:"storage_unavailable"},503);}
}
export async function POST(request:NextRequest){
 const identity=await currentIdentity();
 if(!canWriteLessons(identity)||!identity)return json({ok:false,error:"editor_access_required"},403);
 if(!isSameWriteOrigin(request.headers.get("origin"),request.nextUrl.origin))return json({ok:false,error:"origin_not_allowed"},403);
 if(!isJsonMediaType(request.headers.get("content-type")))return json({ok:false,error:"json_required"},415);
 if(Number(request.headers.get("content-length")||0)>35000)return json({ok:false,error:"too_large"},413);
 let input:unknown;
 try{
  const raw=await readBoundedUtf8Body(request,35000);
    input=JSON.parse(raw);
  }catch(error){if(error instanceof BodyTooLargeError)return json({ok:false,error:"too_large"},413);return json({ok:false,error:"invalid_json"},400);}
 if(!input||typeof input!=="object"||Array.isArray(input))return json({ok:false,error:"invalid_payload"},400);
 const {course,lesson,draft}=input as Record<string,unknown>;
 if(!validLocation(course,lesson)||!validLessonRevision(draft))return json({ok:false,error:"invalid_lesson_revision"},400);
 try {
  if(!await hasLessonRevisionSchema())return json({ok:false,error:"migration_required"},503);
  const revision=await draftLessonRevision(identity,course,lesson as string,draft);
  return json({ok:true,course,lesson,revision,status:"draft"},201);
 }catch{return json({ok:false,error:"storage_unavailable"},503);}
}
