// Integer lattice in half-width and half-radius units. Adjacent tiles reuse
// the same vertex objects, even when the world coordinates are irrational.
export function hexGrid(origin,radius){
 const vertices=new Map(),edges=new Map()
 const offsets=[[1,1],[0,2],[-1,1],[-1,-1],[0,-2],[1,-1]]
 function add(site){
  const points=offsets.map(([dx,dy])=>{
   const x=2*site.q+site.r+dx,y=3*site.r+dy,key=x+','+y
   if(!vertices.has(key))vertices.set(key,{id:vertices.size,xy:[origin+radius*Math.sqrt(3)*x/2,radius*y/2]})
   return vertices.get(key)
  })
  site.corners=points.map(p=>p.xy)
  points.forEach((a,i)=>{
   const b=points[(i+1)%6]
   const key=Math.min(a.id,b.id)+':'+Math.max(a.id,b.id)
   if(!edges.has(key))edges.set(key,{a:a.xy,b:b.xy,sites:[]})
   edges.get(key).sites.push(site)
  })
 }
 return {add,edges}
}
export const edgeColors=['#d6c8b1','#ffdb81','#76efd4','#ffffff']
export function plotStyle(fort,s,edit){
 if(!edit||s.unit?.hp>0||(!s.owned&&!fort.available(s)))return -1
 return edit.plot===s?3:s.owned?2:edit.cash>=s.price?1:0
}
export function eachBorder(fort,edit,draw){
 if(!edit)return
 for(const edge of fort.edges){
  let style=-1
  for(const site of edge.sites)style=Math.max(style,plotStyle(fort,site,edit))
  if(style>=0)draw(edge.a,edge.b,style)
 }
}
