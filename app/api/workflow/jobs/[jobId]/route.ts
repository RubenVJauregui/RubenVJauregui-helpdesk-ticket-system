import { NextResponse } from 'next/server';
import { jobs } from '../../../store';
export async function GET(_:Request,{params}:{params:{jobId:string}}){const job=jobs.get(params.jobId); if(!job)return NextResponse.json({code:-1,msg:'Job not found.'},{status:404}); return NextResponse.json({code:0,data:job});}
