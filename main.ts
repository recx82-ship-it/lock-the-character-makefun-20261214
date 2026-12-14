console.log(`1 ANCHOR (reuse=swap anchor): "Nia,9,round face,amber eyes,left-cheek mole,black twin puffs,teal beads,mustard hoodie #E8A317,indigo shorts,red sneakers,3.5-head proportions,flat cel,thick outline." Sheet:white bg,front/3-4/profile/full-body+5 expressions+palette.
2 SHOT (5s,1 action): [anchor]+[verb+object]+[35mm,eye-level,slow push-in]+[soft key left,5600K]+[style]. Neg:"morphing face,extra fingers,outfit change,text,3D,photo."
3 LOCK: seed4217; inputs=sheet+prev frame @.8; LoRA .8 if avail.; freeze wardrobe/props/bg (vary FG); match-cut action+eyeline; log seed+settings/shot.
4 SOUND: VO first,locked bright-girl voice,140wpm,+2st; <=12 words/5s,0.3s beats; animate/lip-sync to VO; VO -6dB peak,music -18dB,ambience -28dB,SFX on contact.
5 QC: reject mole/bead/palette drift; inpaint hands/face,deflicker; upscale2x>1080x1920,interp.12>24fps; H.264 16Mbps,48kHz,-14LUFS.
FIX: drift>ref .9+shorter; swap>repeat anchor/neg; lips off>retime VO; flicker>lock seed/light/bg.`);
