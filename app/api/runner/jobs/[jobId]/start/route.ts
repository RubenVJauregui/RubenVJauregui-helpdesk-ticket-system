import { NextResponse } from 'next/server';
import { jobs } from '../../../../store';
export async function POST(_:Request,{params}:{params:{jobId:string}}){const job=jobs.get(params.jobId); if(!job)return NextResponse.json({code:-1,msg:'Job not found.'},{status:404}); const updated={...job,status:'runner_blocked' as const,currentStep:'Waiting for automation runner',error:'Automation runner is not connected in this deployment. The workflow data is prepared and can be processed manually.'}; jobs.set(params.jobId,updated); return NextResponse.json({code:0,data:{job:updated}});}
