export type ClubRating = { id:string; ovr:number; atk:number; mid:number; def:number; gk:number; played:number; w:number; d:number; l:number; gf:number; ga:number; pts:number };
export type Fixture = { homeId:string; awayId:string; leg:1|2; round:number };
export type MatchResult = { homeId:string; awayId:string; homeGoals:number; awayGoals:number };
export function buildSingleRoundSchedule(ids:string[]):Fixture[][] {
  if(ids.length<2) return [];
  const teams=[...ids]; if(teams.length%2) teams.push('__BYE__');
  const n=teams.length, half=n/2, rounds:Fixture[][]=[];
  let rotating=[...teams];
  for(let r=0;r<n-1;r++){
    const fixtures:Fixture[]=[];
    for(let i=0;i<half;i++){
      const a=rotating[i],b=rotating[n-1-i]; if(a==='__BYE__'||b==='__BYE__') continue;
      const flip=(r+i)%2===1;
      fixtures.push({homeId:flip?b:a,awayId:flip?a:b,leg:1,round:r+1});
    }
    rounds.push(fixtures);
    rotating=[rotating[0],rotating[n-1],...rotating.slice(1,n-1)];
  }
  return rounds;
}
export function buildSchedule(ids:string[]):Fixture[][] {
  const first=buildSingleRoundSchedule(ids);
  const offset=first.length;
  const second=first.map((round,index)=>round.map(f=>({homeId:f.awayId,awayId:f.homeId,leg:2 as const,round:index+1+offset})));
  return [...first,...second];
}
export function buildSplitSchedule(topIds:string[],bottomIds:string[]):Fixture[][] {
  const top=buildSchedule(topIds);
  const bottom=buildSingleRoundSchedule(bottomIds);
  const length=Math.max(top.length,bottom.length);
  return Array.from({length},(_,i)=>[...(top[i]||[]),...(bottom[i]||[])]);
}
function clamp(n:number,min:number,max:number){return Math.max(min,Math.min(max,n))}
function goals(attack:number,opponentDefense:number,keeper:number,home:boolean,random:()=>number){
  const quality=(attack-opponentDefense)/18-(keeper-70)/25+(home ? .22 : 0);
  const mean=clamp(1.25+quality,.25,3.4);
  const roll=random();
  const noise=(random()+random()+random()-1.5)*1.8;
  return clamp(Math.round(mean+noise+(roll>.88?1:0)),0,6);
}
export function simulateRound<T extends ClubRating>(clubs:T[],fixtures:Fixture[],random:()=>number=Math.random):{clubs:T[];results:MatchResult[]}{
 const next=clubs.map(c=>({...c})),byId=new Map<string,ClubRating>(next.map(c=>[c.id,c] as const)),results:MatchResult[]=[];
 for(const f of fixtures){
  const h=byId.get(f.homeId),a=byId.get(f.awayId);if(!h||!a)continue;
  const hg=goals(h.atk,(a.mid+a.def)/2,a.gk,true,random);
  const ag=goals(a.atk,(h.mid+h.def)/2,h.gk,false,random);
  h.played++;a.played++;h.gf+=hg;h.ga+=ag;a.gf+=ag;a.ga+=hg;
  if(hg>ag){h.w++;h.pts+=3;a.l++}else if(hg<ag){a.w++;a.pts+=3;h.l++}else{h.d++;a.d++;h.pts++;a.pts++}
  results.push({homeId:h.id,awayId:a.id,homeGoals:hg,awayGoals:ag});
 }
 return {clubs:next,results};
}
export function sortTable<T extends ClubRating>(clubs:T[]):T[]{return [...clubs].sort((a,b)=>b.pts-a.pts||(b.gf-b.ga)-(a.gf-a.ga)||b.gf-a.gf||a.id.localeCompare(b.id))}
