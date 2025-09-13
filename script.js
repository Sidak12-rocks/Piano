const AudioContext=window.AudioContext || window.webkitAudioContext;
const audioCtx=new AudioContext();

document.querySelectorAll(".key").forEach(key=>{
    key.addEventListener("click",()=>{
        const note=key.getAttribute("data-note");
        playNote(note);
    });
});

function playNote(freq){
    const osc=audioCtx.createOscillator();
    const gainNode=audioCtx.createGain();
    osc.type="sine";
    osc.frequency.value=freq;

    gainNode.gain.setValueAtTime(0.2,audioCtx.currentTime);
    osc.start();
    osc.stop(audioCtx.currentTime+1);
}