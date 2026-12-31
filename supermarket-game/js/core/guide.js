// Replace this profile to change the guide without editing game actions.
// Keys are the exact spoken prompts, including the numbers for arithmetic.
// Values are paths relative to audio/, e.g. "guide/scan.mp3".
// Unrecorded prompts use the device voice. The dinosaur has a separate track.
const guideProfile={
 language:'he-IL',
 preferredVoice:'',
 rate:.88,
 clips:{}
}

let guideQueue=null
function speakGuide(text,queued){
 const file=guideProfile.clips[text]
 const turn=voiceTurn
 const current=()=>turn===voiceTurn&&!muted&&!document.hidden
 const fallback=()=>{if(current())speakOnDevice(text,false)}
 if(!file&&(!queued||!guideQueue))return fallback()
 const previous=queued&&guideQueue
 async function play(){
  if(previous)await previous
  if(!current())return
  if(!file||!AudioEngine)return fallback()
  try{
   wakeAudio()
   if(!audio)return fallback()
   const data=await recording(file)
   if(!current())return
   await playVoiceClip(data.slice(0),1,turn)
  }catch(error){
   fallback()
  }
 }
 const task=guideQueue=play()
 return task.finally(()=>{if(guideQueue===task)guideQueue=null})
}
