// Only the synthetic clients created for the drill connect to this loopback relay.
import net from "node:net";
import {once} from "node:events";
import {until} from "../fence-lab/contest.mjs";
export async function relay(){
  let mode="open",queued=[],seen=0;
  const sockets=new Set();
  const server=net.createServer(front=>{
    const back=net.connect(25493,"127.0.0.1");
    function forward(input,output,direction){
      sockets.add(input);
      input.on("error",()=>output.destroy());
      input.on("close",()=>{sockets.delete(input);output.destroy();});
      input.on("data",chunk=>{
        if(mode===direction||mode==="both"){
          queued.push(()=>output.write(chunk));seen++;
        }else output.write(chunk);
      });
    }
    forward(front,back,"request");forward(back,front,"reply");
  });
  server.listen(0,"127.0.0.1");await once(server,"listening");
  return {port:server.address().port,
    cut(direction){if(mode!=="open")throw new Error("partition already active");seen=0;mode=direction;},
    delayed:()=>until(()=>seen>0),
    heal(){mode="open";for(const write of queued)write();queued=[];},
    stop(){for(const socket of sockets)socket.destroy();server.close();}
  };
}
