import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import {pathToFileURL} from 'node:url';
const files=new Set(['/index.html','/style.css','/core.js','/app.js','/docs/sources.html','/assets/sample.mp4','/assets/sample.webm','/assets/cc.svg','/examples/example.srt']);
const types={html:'text/html; charset=utf-8',css:'text/css; charset=utf-8',js:'text/javascript; charset=utf-8',mp4:'video/mp4',webm:'video/webm',svg:'image/svg+xml',srt:'text/plain; charset=utf-8'};
export function serve(){return createServer(async(req,res)=>{const path=req.url?.split('?')[0],name=path==='/'?'/index.html':path;if(!files.has(name)||!['GET','HEAD'].includes(req.method))return res.writeHead(404).end('Not found');
 try{const body=await readFile(new URL(`..${name}`,import.meta.url));const headers={'Content-Type':types[name.split('.').at(-1)],'X-Content-Type-Options':'nosniff','Content-Length':body.length,'Accept-Ranges':'bytes'};let status=200,data=body;
 if(req.headers.range){const m=/^bytes=(\d*)-(\d*)$/.exec(req.headers.range);const start=m?.[1]?+m[1]:m?.[2]?Math.max(0,body.length-(+m[2])):NaN;const end=m?.[1]&&m?.[2]?Math.min(+m[2],body.length-1):body.length-1;
 if(!Number.isSafeInteger(start)||start>=body.length||start>end)return res.writeHead(416,{'Content-Range':`bytes */${body.length}`}).end();data=body.subarray(start,end+1);headers['Content-Range']=`bytes ${start}-${end}/${body.length}`;headers['Content-Length']=data.length;status=206;}
 res.writeHead(status,headers).end(req.method==='HEAD'?undefined:data);}catch{res.writeHead(404).end('Not found');}
});}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){const server=serve();server.listen(Number(process.env.PORT??4173),'127.0.0.1',()=>console.log(`Subtitle Safe Area: http://127.0.0.1:${server.address().port}/`));}
