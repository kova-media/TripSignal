import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
export const runtime='nodejs'; export const dynamic='force-dynamic';
export async function GET(req:Request){
 if(!process.env.DIAG_ALERT_TOKEN || req.headers.get('authorization')!==`Bearer ${process.env.DIAG_ALERT_TOKEN}`) return NextResponse.json({error:'x'},{status:401});
 const id='0d7881c2-c764-41ff-8570-8d785bce81f8'; const db=getDb();
 const alert=await db.query(`select a.*, u.plan, u.subscription_status from alerts a left join users u on u.id=a.user_id where a.id=$1`,[id]);
 const runs=await db.query(`select * from alert_runs where alert_id=$1 order by started_at desc limit 20`,[id]);
 const obs=await db.query(`select id,price,offer,observed_at,departure_date,return_date from fare_observations where alert_id=$1 order by observed_at desc limit 20`,[id]);
 const sig=await db.query(`select id,offer_id,offer,sent_at,reminder_sent_at from signals where alert_id=$1 order by sent_at desc limit 20`,[id]);
 return NextResponse.json({alert:alert.rows,runs:runs.rows,observations:obs.rows,signals:sig.rows});
}
