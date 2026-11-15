/** 卡片先落位，再从已有卡片向目标卡片连续连接。 */
export const LINK = {cardEnter:18, draw:14};
export const connectionAt=(sourceStart:number,targetStart:number,enter=LINK.cardEnter)=>Math.max(sourceStart+enter,targetStart+enter);
export const connectionProgress=(frame:number,sourceStart:number,targetStart:number,draw=LINK.draw)=>{
 const p=Math.max(0,Math.min(1,(frame-connectionAt(sourceStart,targetStart))/draw));
 return 1-Math.pow(1-p,3);
};
export const afterCardProgress=(frame:number,start:number,draw=LINK.draw)=>connectionProgress(frame,start,start,draw);
