// One shared geometry buffer; bulk-synchronous transform, bin and raster phases.
onmessage=async({data:{module,memory,id,count,control}})=>{
 let wasm
 try{wasm=(await WebAssembly.instantiate(module,{env:{memory}})).exports}
 catch(e){postMessage({error:e.message});return}
 wasm.__stack_pointer.value=control-131072*id
 const sync=new Int32Array(memory.buffer,control,16),s=new Int32Array(memory.buffer,wasm.ptr(0),16)
 let seq=0
 const barrier=(step,action)=>{
  if(Atomics.add(sync,2,1)===count-1){
   action()
   Atomics.store(sync,2,0)
   Atomics.store(sync,1,step)
   Atomics.notify(sync,1)
  }else{
   while(Atomics.load(sync,1)<step)Atomics.wait(sync,1,step-1)
  }
 }
 postMessage('ready')
 for(;;){
  while(Atomics.load(sync,0)===seq)Atomics.wait(sync,0,seq)
  seq=Atomics.load(sync,0)
  const t=performance.now()
  wasm.transform(id)
  barrier(1,()=>{sync[6]=1000*(performance.now()-t);s[6]=0;s[2]=sync[3];s[9]=sync[4]})
  const t1=performance.now()
  wasm.bin(id)
  barrier(2,()=>sync[7]=1000*(performance.now()-t1))
  const t2=performance.now()
  wasm.paint(id)
  if(Atomics.add(sync,5,1)===count-1){sync[8]=1000*(performance.now()-t2);postMessage(seq)}
 }
}
