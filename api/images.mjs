import { list, put } from "@vercel/blob";
export default async function handler(req,res) {
  res.setHeader("Cache-Control","no-store");
  try {
    if(req.method==="GET"){
      const items=[];
      let cursor;
      do {
        const page=await list({prefix:"studio/",cursor});
        for(const b of page.blobs){
          const key=Buffer.from(b.pathname.slice(7,-5),"base64url").toString();
          items.push([key,b.url+"?v="+new Date(b.uploadedAt).getTime()]);
        }
        cursor=page.hasMore?page.cursor:undefined;
      } while(cursor);
      return res.json(items);
    }
    if(req.method!=="POST") return res.status(405).end();
    if(!process.env.STUDIO_UPLOAD_KEY || req.headers.authorization!=="Bearer "+process.env.STUDIO_UPLOAD_KEY)
      return res.status(401).end();
    if(req.query.check==="1") return res.status(204).end();
    const key=req.query.key;
    if(typeof key!=="string" || !/^(pic|portrait|background):.{1,160}$/u.test(key)) return res.status(400).end();
    const body=req.body;
    if(!Buffer.isBuffer(body)||body.length>4000000||body.length<20||
      body.toString("latin1",0,4)!=="RIFF"||body.toString("latin1",8,15)!=="WEBPVP8"||
      body.readUInt32LE(4)+8!==body.length) return res.status(415).end();
    const b=await put("studio/"+Buffer.from(key).toString("base64url")+".webp",body,
      {access:"public",allowOverwrite:true,addRandomSuffix:false,contentType:"image/webp",cacheControlMaxAge:60});
    return res.json([key,b.url+"?v="+Date.now()]);
  } catch(e){console.error(e.name);return res.status(503).end();}
}
