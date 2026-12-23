// Camera and character rig test. Replace the setting and action for production.
window.build=(T,g,shots)=>{
 const renderer=new T.WebGLRenderer({antialias:true,alpha:true})
 renderer.setSize(1080,1920)
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(42,9/16,.1,100)
 scene.add(new T.HemisphereLight(0xfffafa,0xcac2ff,1.8))
 const sun=new T.DirectionalLight(0xffedc4,2.3)
 sun.position.set(-4,7,4);scene.add(sun)
 const group=new T.Group();scene.add(group)
 function ball(parent,color,x,y,z,w,h,d){
 const m=new T.Mesh(new T.SphereGeometry(1,32,20),new T.MeshStandardMaterial({color}))
 m.scale.set(w,h,d);m.position.set(x,y,z);parent.add(m);return m
 }
 const ink=0x201925
 for(let i=-6;i<=6;i++){
 ball(scene,0x437e99,i*1.5,-2,-6,1.6,2+Math.cos(i*5),1)
 ball(scene,0x22a993,i*1.3,-2,-4,1.3,1.45+Math.sin(i*4)*.6,1)
 }
 ball(scene,0x97cb50,0,-2.64,0,9,1,9)
 const shadow=ball(scene,0x508b46,0,-1.64,0,.67,.035,.4)
 const cloud=new T.Group();scene.add(cloud)
 for(let i=-1;i<=1;i++)ball(cloud,0xffffff,i*.53,3,-4,.64,.64-.25*Math.abs(i),.48)
 ball(group,0xff5425,0,-.45,0,.45,.65,.36)
 for(const k of [-1,1]){
 ball(group,ink,k*.24,-1.24,0,.064,.4,.064)
 ball(group,ink,k*.27,-1.56,.06,.19,.09,.18)
 }
 const head=new T.Group();group.add(head);head.position.y=.56
 ball(head,ink,0,0,0,.807,.807,.807)
 ball(head,0xfff9ea,0,0,.048,.79,.79,.79)
 for(const k of [-1,1]){
 ball(head,ink,k*.26,.02,.81,.055,.105,.05)
 ball(head,0xff9775,k*.43,-.13,.707,.10,.055,.04)
 }
 ball(head,ink,0,-.21,.82,.08,.089,.04)
 ball(head,0x16558a,0,.56,0,.81,.46,.82)
 ball(head,0xffbe25,.14,.39,.51,.86,.08,.55)
 const arms=[-1,1].map(k=>{
 const pivot=new T.Group();group.add(pivot);pivot.position.set(.32*k,-.2,0)
 ball(pivot,ink,0,-.32,0,.06,.36,.06)
 ball(pivot,0xfff9ea,0,-.69,0,.117,.117,.117);return pivot
 })
 const sky=g.createLinearGradient(0,0,0,1430)
 sky.addColorStop(0,'#2184de');sky.addColorStop(1,'#dffffa')
 return (t,i,u)=>{
 const jump=Math.max(0,1-((t-.55)/.43)**2)
 group.position.y=.6*jump;head.rotation.y=.28*Math.sin(5*t)
 arms.forEach((a,j)=>a.rotation.z=(j?1:-1)*(.48+jump*1.72))
 shadow.scale.x=.67-.2*jump;cloud.position.x=-1.6+.42*t
 camera.position.set(i?.95:0,i?.62:0,i?5.35:6.6-u*.4)
 camera.lookAt(0,.18+jump*.24,0)
 renderer.render(scene,camera)
 g.fillStyle=sky;g.fillRect(0,0,1080,1920)
 g.drawImage(renderer.domElement,0,0)
 }
}
