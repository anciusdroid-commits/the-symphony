/* The Symphony — v2 · LogiFuture */
const CHARS=[
 {id:'claude',kick:'Conductor',name:'Claude',sub:'the conductor',views:'claude',
  simple:'He takes Alex’s direction and the whole brief, writes the plan and tells every musician what to play — and when.',
  skills:['<b>Reads the full brief</b> — overview, goals, formats, references','<b>Preflight</b> — spec freeze → QA gate → version log','<b>Writes every prompt</b> with camera, lens, focal length, shutter, ISO','<b>30+ connections</b> to the tools: Higgsfield, Blender, Adobe, Suno, ElevenLabs, Kling, Jira, Slack, Drive','<b>Director skills</b> — ai-film-director, cinematic-director, cinema-worldbuilder','<b>Approval package</b> before any credit is spent','<b>One version at a time</b> — fewer takes, fewer credits','<b>Reports</b> every change with what, where and timecode'],
  chips:{skills:['preflight','task-observer','ai-film-director','cinematic-director','cinema-worldbuilder','happywan-pe-en','happywan-clay-render','seedance-clean','kling-prompt','nb3-higgsfield-prompt','gpt-image-2-6','banana-pro-director','blender-director · 94','blocking-first-ai-video','video-qa','audio-ears','editor-eyes','earshot-sfx','video-analyzer','deep-research','docs · pptx · xlsx · pdf'],
   plugins:['claude-video-vision','VideoDB','video-shotcraft','video-cleanup','Adobe for creativity','Canva','brand-voice','design','marketing','product-management','productivity','enterprise-search','pdf-viewer','Slack','Zapier'],
   connectors:['Higgsfield','Kling','Suno','ElevenLabs','Blender','After Effects','Premiere Pro','Media Encoder','Photoshop','Illustrator','Lightroom','Jira · Confluence','Gmail · Drive','Desktop Commander','Gemini app']}},
 {id:'gemini',kick:'Second conductor',name:'Gemini',sub:'the eyes and ears',views:'gemini',
  simple:'Claude reads a still frame. Gemini watches the whole clip and hears it — and stops the orchestra the moment a note is wrong.',
  skills:['<b>Watches the clip in motion</b> — a hand that morphs, a face that drifts, a flicker between frames','<b>Hears the sound</b> — an SFX late on the cut, a voice buried under the music','<b>A second, independent mind</b> — a different model checks every plan before Alex sees it','<b>Checks continuity</b> — the same faces, kit and props from shot to shot','<b>Reads reference ads</b> and turns them into shot lists','<b>bet9ja-video-partner</b> — a Gemini skill built for this whole video workflow']},
 {id:'bass',kick:'Double bass',name:'Blender',sub:'the foundation',views:'blender',
  simple:'The deep note under everything: he builds the space, the camera and the movement before a single frame is generated.',
  skills:['<b>Blender MCP</b> — Claude works inside the 3D scene','<b>94 Blender skills</b> routed by blender-director: modelling, environments, materials, lighting, QA','<b>MPFB2 humans</b> with rigs and IK — conducting arms on the beat','<b>Motion reference</b> — whole scenes rebuilt in 3D with the real camera moves','<b>Clay blockout → HappyWan</b> video-to-video: the camera is locked 1:1','<b>This hall</b> — 87 musicians, 192 guests, built here']},
 {id:'violin',kick:'Violins',name:'Video generation',sub:'HappyWan · Seedance · Kling · Higgsfield · Topaz',views:'violin',
  simple:'The melody: the moving pictures. Many players, one voice.',
  skills:['<b>HappyWan</b> — default, best value per second','<b>Seedance 2.5</b> — when HappyWan cannot do it','<b>Kling 4.0</b> at 720p','<b>Topaz</b> — the approved take, from 720p to 4K','<b>Higgsfield</b> — the platform that holds it all','<b>Native audio on</b> — nothing is generated mute','<b>Skills</b> — happywan-pe-en, seedance-clean, kling-prompt, video, blocking-first-ai-video','<b>QC on every take</b> — duplicated frames measured, never hidden']},
 {id:'harp',kick:'Harp',name:'Nano Banana 3 + Photoshop',sub:'stills · faces · retouch',views:'harp',
  simple:'Precise notes: the stills that lock every face, every costume and every first frame.',
  skills:['<b>Character sheets</b> on grey — front, three-quarter, profile, close-up','<b>Keyframes</b>, cutouts, masks, vector shapes','<b>Skills</b> — nb3-higgsfield-prompt, banana-pro-director, image','<b>Photoshop MCP</b> — retouch, generative fill, upscale','<b>Logos are never generated</b> — always the official file']},
 {id:'cello',kick:'Cello',name:'Premiere',sub:'the edit',views:'cello',
  simple:'The story thread: he puts the shots in the right order so the story makes sense.',
  skills:['<b>Premiere Pro MCP</b> — sequences, cuts, markers','<b>Cut on the beat</b> — beat map from audio-ears','<b>Continuity</b> — shot / reverse shot, match cuts on movement','<b>B-roll in blocks</b>, clean returns to the speaker','<b>editor-eyes</b> — cuts, LUFS, voice vs. music, transcript']},
 {id:'brass',kick:'Winds & brass',name:'Suno',sub:'the music',views:'brass',
  simple:'The music. Every league, every campaign gets its own sound.',
  skills:['<b>Suno MCP</b> — create, extend, stems, covers','<b>Different music</b> for every league','<b>Mix order</b> — voice above effects above music','<b>TV loudness</b> — EBU R128, −23 LUFS']},
 {id:'soloist',kick:'Soloist',name:'ElevenLabs',sub:'the voice',views:'soloist',
  simple:'The voice. She tells the story out loud.',
  skills:['<b>ElevenLabs MCP</b> — text to speech, voice design, speech to speech','<b>Never cuts a word</b> — speed-ups you cannot hear','<b>Isolate audio</b> — clean voice from any recording','<b>The legal line</b> on every TVC']},
 {id:'perc',kick:'Percussion',name:'SFX',sub:'every hit has its sound',views:'percussion',
  simple:'Every movement has its sound — that is how the audience feels the animation.',
  skills:['<b>earshot</b> — 922 procedural sounds: whooshes, impacts, foley, UI','<b>ElevenLabs sound effects</b>','<b>Sync check</b> — picture and sound on one timeline, ±40 ms','<b>Whooshes peak</b> exactly on the cut']},
 {id:'dj',kick:'The DJ booth',name:'After Effects',sub:'the mix',views:'dj',
  simple:'He takes everything the orchestra plays and mixes it into the picture you see on the screen.',
  skills:['<b>After Effects MCP + ae-motion</b> — comps, layers, keyframes, expressions','<b>Plugins are his decks</b>','<b>Templates prerendered</b> — only what changes stays live','<b>Brand rules</b> — official logos, company fonts, legal lines','<b>New comps every time</b> — delivered versions are never touched']},
 {id:'stage',kick:'Stage manager',name:'Media Encoder',sub:'delivery',views:'stagemanager',
  simple:'He makes sure the show reaches every stage — every screen, every size.',
  skills:['<b>Media Encoder MCP</b> — queue, presets, encode','<b>108 files</b> — 9:16, 1:1, 4:5, 16:9, DOOH, TV','<b>Verifies every output</b> before it ships','<b>Show in Finder</b> — the file is where you expect it']}
];
const SKILLS=['ai-film-director','cinematic-director','cinema-worldbuilder','happywan-pe-en','happywan-clay-render','seedance-clean','kling-prompt','kling-product-video','video','image','nb3-higgsfield-prompt','banana-pro-director','blender-director','blocking-first-ai-video','video-qa','preflight','audio-ears','editor-eyes','earshot-sfx','video-analyzer','watch','claude-video-vision','cochl-sense','pptx-rapid','canvas-design','frontend-design','docs','xlsx','pdf','task-observer','deep-research','brand-guidelines','theme-factory','web-artifacts-builder','skill-creator','mcp-builder','algorithmic-art','slack-gif-creator','internal-comms','lemo-opuscar','jarvis-voce-romana','video-making','computer-use','chrome-browser','marketing · campaign-plan','marketing · content-creation','marketing · brand-review','design · critique','design · ux-copy','product · brainstorm','videodb · clip','videodb · subtitles','video-shotcraft','video-cleanup','+ 94 Blender skills','Higgsfield MCP','Blender MCP','After Effects MCP','ae-motion','Premiere Pro MCP','Photoshop MCP','Illustrator MCP','Media Encoder MCP','Lightroom','Suno MCP','ElevenLabs MCP','Kling MCP','earshot','Gemini','Slack','Jira','Google Drive'];
const HOT=new Set(['preflight','video-qa','happywan-pe-en','blender-director','audio-ears','Higgsfield MCP','Blender MCP','After Effects MCP','Gemini','+ 94 Blender skills']);

const app=document.getElementById('app');
const HEX='50,0 100,25 100,75 50,100 0,75 0,25';
function charScene(c,i){
  const s=document.createElement('section');s.className='scene char';s.dataset.kind='char';s.dataset.id=c.id;s.dataset.view=c.views||'';
  const fig=c.orbit?`<div class="fig orbit"><video src="media/orbit/${c.views==="claude"?"claude_dd":c.views}.mp4?v=2" muted playsinline preload="auto"></video><video src="media/orbit/${c.views==="claude"?"claude_dd":c.views}.mp4?v=2" muted playsinline preload="auto"></video></div>`:c.views?`<div class="fig">${['front','threequarter','profile','threequarter'].map(v=>`<img src="media/chars/${c.views}_${v}_cut.png" alt="">`).join('')}</div>`
                   :`<canvas width="600" height="750" data-turn="${c.turn}"></canvas>`;
  const src=c.orbit?`360° orbit · <b>HappyWan</b> · from the Nano Banana 3 sheet`:c.views?`Character sheet · <b>Higgsfield · Nano Banana 3</b> · 360° orbit pending`:`360° previz · <b>Blender</b> · character sheet pending`;
  s.innerHTML=`<div class="bigname">${c.name} · ${c.name} · ${c.name} ·</div><div class="beam"></div>
   <div class="floor"><svg viewBox="0 0 100 100"><polygon points="${HEX}"/><polygon points="${HEX}" transform="translate(15 15) scale(.7)"/></svg></div>
   <div class="left">${fig}</div><div class="src">${src}</div>
   <div class="right">
   <div class="idx">${String(i+1).padStart(2,'0')} / ${String(CHARS.length).padStart(2,'0')}</div>
   <div class="kick">${c.kick}</div>
   <h2><span class="nm">${c.name}</span><small>${c.sub}</small></h2>
   <p class="simple">${c.simple}</p>
   <ul class="${c.skills.length>6?'two':''}">${c.skills.map(x=>`<li><span class="t">${x.replace(/<\/b>([\s\S]*)$/,'</b><span class="d">$1</span>')}</span></li>`).join('')}</ul>
   ${c.chips?`<div class="stand">${Object.entries(c.chips).map(([k,v])=>`<div class="row"><em>${v.length} ${k}</em>${v.map(x=>`<span>${x}</span>`).join('')}</div>`).join('')}</div>`:''}
   <div class="count"><b>${c.chips?Object.values(c.chips).reduce((t,v)=>t+v.length,0):c.skills.length}</b> ${c.chips?'skills, plugins and connectors he plays':'skills on this stand'}</div></div>`;
  return s;
}
CHARS.forEach(c=>c.orbit=true);
const ORDER=['claude','gemini','harp','bass','violin','cello','brass','soloist','perc','dj','stage'];
CHARS.sort((a,b)=>ORDER.indexOf(a.id)-ORDER.indexOf(b.id));
const PIPE=['Claude','Gemini','Nano Banana','Blender','Video gen','Premiere','Suno','ElevenLabs','SFX','After Effects','Media Encoder'];
const V=(src,lab,fit)=>({t:'v',src,lab,fit}),I=(src,lab,fit)=>({t:'i',src,lab,fit});
const DD='media/dd/';
const SB=['1.1a_0000_the_ticket','1.1b_0001_the_flip','1.1c_0002_pull_out','1.2a_0004_prize_drops','1.2b_0006_lands_at_shop','1.2c_0008_drone_into_shop','1.3a_0010_bonus_drops','1.3b_0011_money_back','1.3c_0012_odds_boosts','1.3d_0013_so_much_more','1.4a_0015_snap_zoom_tv','1.4b_0017_three_ways_in','1.4c_0019_ticket_takes_off','1.5a_0021_quick_flip','1.5b_0022_extrude_neon','1.5c_0023_sign_lit','1.6a_0024_pull_back','1.6b_0025_hero_shot','1.6c_0028_end_card'];
const A=(src,lab)=>({t:'a',src,lab});
const PRAC={
 claude:[
  {title:'The brief',cap:'Bet9ja × Detty December, “Road to ₦100M”: a 30-second TVC. Claude reads the whole ticket (goals, formats, deadlines, legal) and turns it into a plan.',g:'g2',items:[
   {t:'code',lab:'<b>The plan</b> · written by Claude',text:`CAMPAIGN .... Bet9ja × Detty December — Road to N100M
SPOT ........ 30″ TVC · one master, every screen
<span class="hl">DEADLINES</span>
  Nov 09  first draft (48 h feedback)
  Nov 23  ARCON clearance
  Dec 01  on air
<span class="hl">STORY</span>
  golden ticket → prizes drop over Lagos → the shop
  → three ways to play → the ₦100M hero → end card
<span class="hl">RULES</span>
  official logos only · no children · 18+ on every frame
  “N100M” in the copy, never invented UI
<span class="hl">OUTPUT</span>
  3 masters → every format the media plan needs`},I(DD+'img/kv.jpg','<b>Key visual</b> · the campaign')]},
  {title:'The storyboard',cap:'It never lands on the first try. Draft after draft, until v9: the board the client approved, 16 frames, each with a second on the timeline.',g:'sb',special:'sbmorph'},
  {title:'The structure: ABCD',cap:'Before a frame is drawn, the 30 seconds are built on YouTube’s ABCD — Attention, Branding, Connection, Direction. Here is where each one lands in the spot that aired. Click the timeline to jump.',g:'g1',special:'abcd',sound:true},
  {title:'Every credit, approved',cap:'Each shot gets a plan, a cost and a reason before a single credit is spent — and what is better done in After Effects never goes to the generator.',g:'g2',items:[
   {t:'code',lab:'<b>Shot plan</b> · storyboard v9 → v82',text:`Storyboard v9 · 16 frames · cut as it aired (v82)

SHOT      v9 FRAMES         WHAT HAPPENS              SEC
S1        0.0 → 1.4    ticket spins, flips to ROAD    3.3
S2a       1.4 → 2.6    gold ticket → Lagos            1.1
S2b       2.6 → 4.4    the dive · gift at the shop    1.0
S2b2-S3   4.4 → 6.0    into the packed shop           4.2
S3        7.8          push into the shop TV          0.6
S4        9.6          Bonus Drops · Money Back       1.8
D10       12.4         prize hands                    2.4
E7-E6     12.4 → 14.8  into the Smart TV → sports     2.3
G23       14.8 → 18.3  sports → casino → virtuals     3.8
S6        18.3 → 20.0  the golden ticket flies in     1.7
S7 G1-G2  20.0 → 24.3  flip → letters become sign     2.2
S7 G3     24.3 → 26.2  arena · golden tickets         2.7
END       27.5         end card on the stage TV       3.1
                                              total  30.0

<span class="hl">In AE, not the generator:</span> tiles UI, TV comps,
bolt flash, crash zoom, end card, every logo.`},I(DD+'img/shotplan_v9_frames.jpg','<b>Start → end frames</b> · storyboard v9',true)]},
  {late:'dj',title:'Quality control, frame by frame',cap:'Nothing reaches the client without a check: interlacing for TV, loudness per channel, frame-accurate cuts, faces, hands, logos.',g:'g3',items:[I(DD+'img/qc_MASTER_60p_progresiv_17.267s.jpg','<b>Proof</b> · field tearing found & fixed',true),I(DD+'img/v3check.jpg','<b>Shot check</b> · v3',true),
   {t:'code',lab:'<b>Checks</b> · every delivery',text:`TV     25i TFF · ProRes 422 · −23 LUFS
       true peak ≤ −1 dBTP
Web    60p · H.264 · −16 LUFS
DOOH   12 s · MUTE

3.48 s at 60p is not a frame
→ rounded to frame 209 (3.4833)
→ offsets recalculated

<span class="hl">82 versions</span> of the 30″ — every one
kept; AE export project up to v96.`}]},
  {late:'stage',title:'The machine behind it',cap:'The boring part, automated: cutting, encoding, naming, copying to every city. Scripts Claude wrote for this one campaign.',g:'g1',big:['108','unique files'],items:[
   {t:'code',lab:'<b>DELIVERY</b> · Nov 24 → Dec 1',text:`EXPORT Detty December/
├─ 00 MASTERS     16:9 4K60 · 9:16 4K60 · 21:9 PRE
├─ DELIVERY/
│  ├─ TVC_MNET       8   broadcast DStv · SuperSport
│  ├─ SQUEEZEBACK   13   animated frames, alpha
│  ├─ ESPN           7   XAVC Intra · SDR + HLG
│  ├─ MASTERS       10
│  ├─ SOCIAL        18   9:16 · 4:5 · 1:1 × 30/15/6 s
│  ├─ DOOH          32   12 s · mute · 32 screen sizes
│  ├─ AMD           12   retail with sound
│  ├─ LED            3
│  ├─ TRANSSION      5   in-app splash ≤ 10 MB
│  └─ BY LOCATION  <span class="hl">117 copies · 12 cities</span>
└─ <span class="hl">71 Python + 42 shell scripts</span> wrote, checked and named it all`}]}],
 gemini:[{title:'Two minds, one answer',cap:'Claude builds, Gemini listens and challenges. Each problem goes back and forth until both agree — before Alex sees anything. Real problems from this presentation:',g:'g1',special:'synergy'}],
 harp:[
  {title:'The cast',cap:'Every person who appears in the spot is locked first — one sheet, the same faces in every shot.',g:'g2',items:[I(DD+'kling/cast_sheet.jpg','<b>Cast sheet</b> · the viewing-centre crowd',true),I(DD+'refs/comp_13a.jpg','<b>Keyframe</b> · built from the cast')]},
  {title:'Made for this spot',cap:'Every place and object in the spot was generated for it, then locked and reused shot after shot: the shop, the parachute, the ticket, the viewing centre, the match on the TVs, the prizes, the cast.',g:'sheets',items:[I(DD+'made/shop.jpg','<b>The shop</b> · Lagos, night'),I(DD+'made/parachute.jpg','<b>The parachute</b> · over Lagos'),I(DD+'made/ticket_front.jpg','<b>The ticket</b> · front'),I(DD+'made/ticket_back.jpg','<b>The ticket</b> · back'),I(DD+'made/viewing_centre.jpg','<b>The viewing centre</b>'),I(DD+'made/tv_match.jpg','<b>The match</b> · on the TVs'),I(DD+'made/prize_phones.jpg','<b>The prizes</b>'),I(DD+'made/cast.jpg','<b>The cast</b> · locked faces')]},
  {title:'One picture became the ending',cap:'The Design team gave us one still for the end card. It became the last seconds of the spot.',g:'g1',special:'onepic',sound:true}],
 bass:[{title:'The whole story, in Blender',cap:'All 30 seconds built as a grey 3D set first — every shot with its own camera and lens, every move timed to the voice-over. Then the same moment, from the camera, and in the spot that aired.',g:'g1',special:'bstory'},{title:'Six steps, one shot',cap:'The method step by step, illustrated on the parachute shot: from a line in the shot list to the frame that aired.',g:'g1',special:'six'},{title:'The camera, before the picture',cap:'The shop shot, blocked in Blender: the parachute lands, the camera walks in, the room jumps on the goal, we go into the screen. Updated to the exact timing of the cut that aired.',g:'g2',items:[V(DD+'vid/shop_v12_blocking.mp4','<b>Blender v12</b> · shop shot · 1:1 with v82',true),V(DD+'vid/motionref.mp4','<b>First motion reference</b> · the whole spot, November')]}],
 violin:[
  {title:'From Blender to video',cap:'The same 3 seconds, three times: the blocking, the photos and background projected onto it, and the video the generator made by following both.',g:'b2v',items:[V(DD+'vid/dd_blender_to_video.mp4','<b>Blocking → photos & background → video</b> · the shop shot',true),I(DD+'img/shop_keyframes.jpg','<b>The photos</b> · 9 keyframes, one every half second',true),I(DD+'img/shop_trio.jpg','<b>The people</b> · locked on grey',true),I(DD+'img/shop_room.jpg','<b>The background</b> · the room')],sound:true},
  {title:'How we prompt now',cap:'A Detty December shot, written with every camera setting, the exact camera move, and what each person in frame does — and when.',g:'np',items:[
   {t:'code',lab:'<b>HappyWan prompt</b> · shot 1.3a',text:`<span class="hl">No background music, only ambient and action sound.</span>
SHOT 1.3a · “Bonus drops” · 5 s · 16:9 · 720p · native audio ON

<span class="hl">REFERENCES</span>
@Image1 cast sheet — the same 8 men, faces and sweaters
@Image2 viewing-centre background · @Image3 start frame 1.3a
@Video1 Blender motion reference — camera path only

<span class="hl">CAMERA</span>
ARRI Alexa Mini LF · Signature Prime 35 mm · T2.0
1/50 s (180° shutter) · ISO 1280 · 3200 K tungsten
gimbal at seated eye height 1.2 m, 4 m behind the back row

<span class="hl">MOVEMENT</span>
slow dolly push-in down the centre aisle, 1.5 m in 5 s,
constant speed, fixed focal length, never drifting sideways;
ends on a medium shot of the middle TV over the front row

<span class="hl">WHO DOES WHAT</span> (left → right, from @Image1)
green sweater · front left · phone in right hand, screen a blank green glow
red Christmas sweater · leans in, elbows on knees, eyes on the TV
Santa hat · only after the goal at 3.2 s jumps up, both fists high, stool tips back
grey + white sweaters · high five, only after the Santa hat jumps
orange sweater · half stands, hand on his head in disbelief
navy sweater · stays seated, sips from a bottle, then smiles
denim jacket · back right · films the room on his phone

<span class="hl">LIGHT</span>
green LED strips along the ceiling, warm string lights,
TV glow on the faces, light haze in the air

<span class="hl">SOUND</span>
room murmur → at 3.2 s a roar, stool scrape, glass clink;
TV commentator audible, words unintelligible

no logos, no readable text, no children
<span class="hl">No background music, only ambient and action sound.</span>`},
   I(DD+'sb/1.3a_0010_bonus_drops.jpg','<b>@Image3</b> · start frame'),I(DD+'kling/cast_sheet.jpg','<b>@Image1</b> · cast sheet',true),V(DD+'vid/motionref.mp4','<b>@Video1</b> · Blender camera path')]},
  {title:'One prompt, built block by block',cap:'The shop shot. Each block added to the prompt — and the take that shows what went wrong without the next one. Click to add the next block.',g:'g1',special:'pbuild',sound:true},
  {title:'The generations',cap:'Every shot, from its first take to the one that aired. Each flip is a take we threw away — and the hallucination that killed it.',g:'sb',special:'gevo'},
   {title:'From 720p to 4K',cap:'Every try is 720p. The one we approve goes through Topaz and comes out in 4K.',g:'g1',special:'upscale'}],
 cello:[{title:'From v1 to v82',cap:'The same 12 moments of the spot, version after version — from the first draft to the master that aired. Every change is a fix.',g:'sb',special:'vevo'},{title:'Every frame, every sound',cap:'The picture, checked frame by frame. The sound, measured on every file.',g:'g1',special:'qc'},{title:'From animatic to v77',cap:'The same 30 seconds, rebuilt again and again: animatic with temp voice → first drafts → the version that went on air.',g:'g4',items:[V(DD+'vid/animatic.mp4','<b>Animatic</b> · temp VO'),V(DD+'vid/draft_v10.mp4','<b>Draft v10</b>'),V(DD+'vid/draft_v22.mp4','<b>Draft v22</b>'),V(DD+'vid/v65.mp4','<b>v65</b> · digital')]}],
 brass:[{title:'Casting the music',cap:'Three tracks tried against the picture before one won. Press play.',g:'g3',items:[A(DD+'aud/music_v1_amapiano.mp3','v1 · afro-amapiano'),A(DD+'aud/music_v2_logdrum.mp3','v2 · Detty party, log drum'),A(DD+'aud/music_final.mp3','final · Nothing Faster')]}],
 soloist:[{title:'A guide voice, then a real one',cap:'ElevenLabs voices came first — a guide track to time the cut and to brief the actor. The final voice-over is a real voice actor. Press play.',g:'g3',items:[A(DD+'aud/vo_temp.mp3','ElevenLabs guide · temp'),A(DD+'aud/vo_v2_oladeep.mp3','ElevenLabs guide · v2 Ola, deep'),A(DD+'aud/vo_v2_commentator.mp3','ElevenLabs guide · v2 NG commentator'),A(DD+'aud/vo_v3_oladeep.mp3','ElevenLabs guide · v3 Ola, deep'),A(DD+'aud/vo_v3_commentator.mp3','ElevenLabs guide · v3 NG commentator'),A(DD+'aud/final_mix_actor.mp3','<b>Final · real voice actor</b> · v82 mix')]}],
 perc:[{title:'Every hit, its own sound',cap:'Shimmer on the ticket, the drone dive, the tile hits, the TV whips, the boom on the fly-through — each one on its frame.',g:'g2',items:[V(DD+'vid/v77.mp4','<b>v77</b> · listen to the SFX',true),{t:'code',lab:'<b>SFX layer</b> · Detty December',text:`00.0  ticket shimmer · party
04.0  drone dive
11.0  wipe · tile hits
13.0  pull-out pings
17.0  TV whips
24.0  zoom · word
28.0  fly-through boom

12 s cut: <span class="hl">whoosh peaks at 6.14 s</span>,
the middle of the swipe.`}],sound:true}],
 dj:[{title:'The whole timeline',cap:'The After Effects comp the master was made from — every layer, every cut, every take that was tried and switched off. It plays in sync with the spot.',g:'g1',special:'aetl',sound:true},
     {title:'Where it all comes together',cap:'After Effects is the final destination: the generations, product screens, logos and disclaimers meet in one master comp — and every format is cut from it.',g:'g1',special:'onecomp'},
     {title:'The result',cap:'Road to ₦100M — v82, the 30″ that went on air on December 1st. Real voice actor, final mix.',g:'g1',items:[V(DD+'vid/v82_final.mp4','<b>Detty December</b> · v82 · TV 30″ · final',true)],sound:true}],
 stage:[
  {title:'Three masters, every cut',cap:'Every cutdown is a cut from the 30″ master — no new footage. Each length gets its own mix from the VO, music and SFX stems.',g:'g1',special:'cuts'},
  {title:'Two masters, every format',cap:'Every shot is generated at 720p and Topaz takes it to 4K. From there come two 4K masters, 16:9 and 9:16. One Media Encoder queue turns them into every resolution and every frame rate the channels ask for. Real numbers, read from the delivery folder. Click to replay.',g:'g1',special:'fanout'},
  {title:'Every screen',cap:'108 unique files, each one shown at its real proportions — from the 4K TV master to a 240×240 screen in a mall. Hover any of them.',g:'g1',special:'formats',big:['108','unique files']},
  {title:'Squeezebacks, animated',cap:'For DStv · SuperSport the spot plays inside the broadcast: an animated frame around the match, with and without the window — 13 files, every one moving.',g:'mv',items:[V(DD+'fmt/move_squeeze.mp4','<b>Squeezeback</b> · with the match in the window',true),V(DD+'fmt/move_vertical.mp4','<b>Social</b> · 9:16',true),V(DD+'fmt/move_led.mp4','<b>LED</b> · wide screen',true)]},
  {title:'The clock',cap:'From the approved 4K master to every file delivered — in one week. What an agency schedules in weeks.',g:'g1',special:'clock'},
  {title:'Every city, its own folder',cap:'One folder per channel, per city, per screen — each file already renamed for its location. Every media owner opens their folder and finds exactly their files.',g:'g1',special:'tree'}]
};
const SYN=[
 {p:'After Effects: a section of violins, or the DJ?',c:'Violins — it plays many layers at once.',g:'Two violin sections confuse the audience. Strictly the DJ.',r:'After Effects = the DJ'},
 {p:'Can an audio-driven shot sync a whole orchestra to Wagner?',c:'Drive every shot from the music.',g:'Not reliably. Cut short shots on the accents.',r:'Conductor driven from the beat map, in Blender'},
 {p:'Is the soprano phrase in 9/8, 0.83 s a beat?',c:'Measured: one beat is 0.627 s, a bar 1.88 s.',g:'Agreed — my 9/8 was wrong. Use the measured grid.',r:'Every cut on the measured beat'},
 {p:'Twelve characters, each with every skill?',c:'List everything each one can do.',g:'Too much. One line a child understands, detail in small print.',r:'One big simple line per musician'}];
const PSTEP={claude:0,gemini:1,harp:2,bass:3,violin:4,cello:5,brass:6,soloist:7,perc:8,dj:9,stage:10};
function tile(it){
  if(it.t==='code')return `<div class="tile"><div class="code" data-type="${encodeURIComponent(it.text)}"></div><div class="lab">${it.lab}</div></div>`;
  if(it.t==='chat')return `<div class="tile"><div class="chat">${it.msgs.map(m=>`<div class="msg ${m[0]}"><i>${m[1]}</i>${m[2]}</div>`).join('')}</div><div class="lab">${it.lab}</div></div>`;
  if(it.t==='a')return `<div class="tile aud" data-src="${it.src}"><div class="bars">${'<i></i>'.repeat(28)}</div><button type="button">▶</button><div class="lab">${it.lab}</div></div>`;
  const media=it.t==='v'?`<video src="${it.src}" muted playsinline loop preload="none"></video>`:`<img src="${it.src}" alt="" loading="lazy">`;
  return `<div class="tile ${it.fit?'fit':''}">${media}${it.lab?`<div class="lab">${it.lab}</div>`:''}</div>`;
}
const CUTS=[['30s',[[0,30]],'TV · ESPN · social · AMD · LED'],['15s',[[0,3.48],[6.39,9.27],[12.62,15.8],[24.54,30]],'TV · social'],['12s',[[0,3.48],[12.62,15.42],[23.98,29.98]],'TV · squeezeback · all DOOH'],['10s',[[0,3.483],[23.633,30]],'TV · squeezeback'],['6s',[[21,25],[27.28,29.28]],'social'],['5s',[[21,24],[27.28,29.28]],'TV'],['5s',[[21,26]],'Transsion splash']];
const CITIES=[['Lagos',46],['Online social',19],['DStv · SuperSport',18],['Abuja',7],['ESPN',7],['Port Harcourt',5],['TVC terrestrial',4],['Asaba',2],['Ibadan',2],['Aba',1],['Bayelsa',1],['Enugu',1],['Kano',1],['Owerri',1],['Sapele Road',1],['Uyo',1]];
const BSTORY=[['0.0–3.5 s','The ticket on stage','Gold ticket flips between both faces, confetti falls, the camera pulls back.','50 mm'],
['3.5–7.0 s','Parachutes over Lagos','The hero gift drops toward one street; the aerial camera follows it down.','35 mm'],
['7.0–12.0 s','The shop','The gift lands, the camera walks through the door, the room jumps on the goal, we go into the middle TV.','28 mm'],
['12.0–16.0 s','The TV wall & the prizes','Bonus Drops, Odds Boosts, Money Back — then the WINNER phones come up into frame.','24 mm'],
['16.0–21.0 s','Over the city','Sports, Casino, Virtuals as holograms; the ticket flies through them.','24 mm'],
['21.0–23.0 s','The flip','The ticket turns to camera and becomes the Road to N100M sign.','85 mm'],
['23.0–27.0 s','The prize stage','From the sign, the camera pulls back over the podium, fireworks.','35 mm'],
['27.0–30.0 s','End card','Official logo — built in After Effects, not in 3D.','50 mm']];
const BOV=['01_S01_bilet_scena','02_S02-S03_parasute_Lagos','03_S04-S06_shop_interior_TV','04_S07_perete_TV_telefoane','05_S08_holograme_oras','06_S09_bilet_flip_logo','07_S10_scena_premii','08_S11_end_card'];
const PB=[
 {k:'HEADER',t:`SHOT S3 · “The gift lands” · 5 s · 16:9 · 720p · native audio ON
A Bet9ja shop on a Lagos street at night;
men inside watching a football match.`,take:'G04 · the first take',bad:'The generator invents everything: a different shop, a shapeless parachute, random people, nothing on the TV.'},
 {k:'REFERENCES',t:`@Image1 start frame — the street, the gift just landed by the door
@Image2 the shop interior — walls, benches, three TVs
@Image3 cast sheet — the same men, faces and shirts, every shot
@Image4 the official golden ticket — only inside the middle TV`,take:'S3a · v9',bad:'Right shop, right parachute, right room — but the camera rushes in like a drone and the crowd sits frozen in rows.'},
 {k:'CAMERA',t:`ARRI Alexa 35 · Signature Prime 28 mm · T2.8
1/50 s (180° shutter) · ISO 1600 · 3200 K inside,
sodium street light outside · gimbal at 1.6 m,
starting 6 m from the door`,take:'S3b · v9 · “natural people”',bad:'Real lens, real height — now it looks filmed. But the camera stops short of the TVs and the men stand like statues.'},
 {k:'MOVEMENT',t:`0–1.5 s  walk forward to the door, past the landed gift
1.5–3 s  through the doorway, the three TVs centred
3–5 s    slow push down the aisle, ends on the middle TV
         over the heads · fixed focal length, no drift`,take:'S3b · v9 · push into the screen',bad:'The move is right — and the ticket breaks out of the TV and fills the whole frame.'},
 {k:'WHO DOES WHAT',t:`back rows seated, small movements — nobody looks at the camera
2.6 s the goal: the white shirt jumps first, both arms up;
only after him the blue and maroon shirts stand, fists high;
the orange shirt grabs his head
the ticket stays inside the middle TV the whole time`,take:'Shop crowd · v3',bad:'Everyone reacts on the goal, each his own way, the ticket stays in the screen. Still flat light — and the ticket just sits there.'},
 {k:'LIGHT + SOUND',t:`fluorescent tube + purple LED over the TVs, TV glow on the
backs of heads, wet street reflections outside
the ticket bursts open on the middle TV only after the goal
street night → room murmur → 2.6 s roar, benches scrape
No background music. No readable text, no logos — they go on in
After Effects. No children.`,take:'S2b2-S3 · v70 · aired',bad:'',ok:'The take that aired: the gift lands, the room jumps on the goal, the ticket bursts on the middle TV.'}];
const GEVO=[['The ticket',[['G01','first brand, flat gold'],['S1 v62','two spins, sped up 1.7×']],'S1 v63'],
 ['Parachutes over Lagos',[['G02','no parachutes, just a pan'],['G02r','the ticket shrinks into a party'],['G80','gifts, no brand on the canopy']],'S2a v9'],
 ['The dive',[['G03','a green blob, no brand'],['S2b','print lost mid-dive'],['S2b-2','canopy changes colour']],'S2b1 v9b'],
 ['The shop',[['G04','a random room, nothing on the TV'],['G41','faces turn to the camera'],['S3a','the crowd sits frozen'],['S3b','the ticket breaks out of the TV']],'S2b2-S3 v70'],
 ['The TV',[['G72','the boards bend'],['S3b','men stand like statues']],'S4 v73'],
 ['The prizes',[['G06','fake prize cards'],['G37b','hands from another room']],'D10 v70'],
 ['Into the Smart TV',[['S5 v9','the phone melts into light too early']],'E7 v70'],
 ['Sports',[['G14','a TV wall, no world'],['G22','whip through the worlds'],['G35i','a car drives through the frame']],'G23d'],
 ['Casino & Virtuals',[['G34','worlds stuck on the TVs']],'G23b'],
 ['The ticket returns',[['G87','pull back, ticket too small'],['G11','ticket floating in bokeh']],'S6 F1 v9b'],
 ['The flip',[['G12','black back on the ticket'],['G53','blank ticket, no letters'],['S7 F2','letters extrude off the gold']],'S7 G2 v75'],
 ['The finale',[['G13','palm trees, wrong stage'],['G61','prizes come alive'],['G86','pyro + orbit, sign unreadable'],['G88','circular dolly, too long']],'S7 G3 v75']];
const VEVO={ids:['v01','v07','v09','v12','v19','v26','v32','v39','v65','v75','v79','v82'],
 note:{v01:'first draft',v07:'Nov 09',v09:'storyboard v9 · Kling 4.0',v12:'Nov 12',v19:'Nov 13',v26:'Nov 13',v32:'Nov 16',v39:'TV + digital split',v65:'Nov 20',v75:'titled for TV',v79:'rejected · too dark',v82:'the master that aired'},
 moments:['0:01 the ticket','0:04 Lagos','0:05 the dive','0:07 the shop','0:09 the goal','0:10 on the TV','0:13 the prizes','0:16 into the Smart TV','0:17 sports','0:19 virtuals','0:22 the flip','0:26 the finale']};
function special(kind){
  if(kind==='abcd'&&typeof abcdHTML==='function')return abcdHTML();
  if(kind==='qc'&&typeof qcHTML==='function')return qcHTML();
  if(kind==='onepic')return onePicHTML();
  if(kind==='fanout')return '<div class="tile fanout"></div>';
  if(kind==='upscale')return '<div class="tile upscale"></div>';
  if(kind==='onecomp')return `<div class="tile onecomp"><div class="oc m"><video src="${DD}vid/v82_final.mp4" muted loop playsinline></video><div class="lab"><b>Master comp</b> · TVC 16:9 · 3840×2160 · 175 layers</div></div>
   <div class="oc v"><video src="${DD}fmt/move_vertical.mp4" muted loop playsinline></video><div class="lab"><b>Social</b> · 9:16</div></div>
   <div class="ocs"><div class="oc s"><video src="${DD}fmt/move_squeeze.mp4" muted loop playsinline></video><div class="lab"><b>Squeezeback</b> · animated, live match inside</div></div>
   <div class="oc l"><video src="${DD}fmt/move_led.mp4" muted loop playsinline></video><div class="lab"><b>LED / DOOH</b> · stadium & street screens</div></div></div>
   <div class="ocbar"><span><b>1</b> master comp</span><i>→</i><span><b>108</b> files</span><i>→</i><span><b>117</b> copies</span><i>→</i><span><b>12</b> cities</span></div></div>`;
  if(kind==='gevo')return GEVO.map((g,i)=>{if(i===4)return '';const n=String(i+1).padStart(2,'0');return `<div class="tile sbm evo" data-i="${i}">${g[1].map((t,k)=>`<img src="${DD}genevo/${n}_${k+1}.jpg" alt="" data-r="${k+1}">`).join('')}<img src="${DD}genevo/${n}_F.jpg" alt="" data-r="F"><div class="lab"></div></div>`}).join('')+`<div class="tile ver evc w4"><b>TAKE 1</b><small>first try, every shot</small><em>click to replay</em></div>`;
  if(kind==='vevo')return VEVO.moments.map((m,i)=>{const n=String(i+1).padStart(2,'0');return `<div class="tile sbm evo" data-i="${i}">${VEVO.ids.map(v=>`<img src="${DD}verevo/${v}_${n}.jpg" alt="" data-r="${v}">`).join('')}<div class="lab">${m}</div></div>`}).join('')+`<div class="tile ver evc"><b>V1</b><small>first draft</small><em>click to replay</em></div>`;
  if(kind==='pbuild')return `<div class="tile pbuild"><div class="pbl"><div class="pcode"></div><div class="lab"><b>Prompt</b> · reconstructed for this talk</div></div>
   <div class="pbr"><div class="pvid"><video playsinline loop></video><div class="lab"><b class="ptake"></b></div></div><div class="pnote"></div></div>
   <div class="psteps">${PB.map((b,i)=>`<button data-i="${i}"><small>+${i+1}</small>${b.k}</button>`).join('')}<button class="pnext">add next block →</button></div></div>`;
  if(kind==='six'){const S=[
   ['1','Shot list','Every frame of the storyboard becomes a line: what we see, how long, how the camera moves. <em>“3.5 s — parachute over Lagos, the camera follows it down to the shop.”</em>',`<img src="${DD}sbv/v9/02.jpg" alt="">`],
   ['2','Grey scene','Simple shapes at real scale: city blocks, the bridge, a 9 m shop, a 4 m parachute, 1.80 m mannequins. No textures, no pretty light — only volumes and distances.',`<img src="${DD}blk/ov_02_S02-S03_parasute_Lagos.jpg" alt="">`],
   ['3','Camera & move','The real sensor and lens — ARRI Alexa 35, 35 mm — animated on the voice-over timing. Framing, path, rhythm, who stands where: every directing decision happens here.',`<pre>shot  S02–S03 parachutes
time  3.5 → 7.0 s
cam   ALEXA 35 · 24.88 × 14 mm
lens  35 mm · 24 fps
path  aerial, follows the hero
      gift down to the street</pre>`],
   ['4','Grey render','A grey clip, exactly like an animatic, plus a JSON file with every camera setting.',`<video src="${DD}blk/s02_grey.mp4" muted loop playsinline autoplay></video>`],
   ['5','Video-to-video','The grey clip goes to the generator as reference, with a prompt that describes only the look. It keeps the composition, the move, the timing and the positions — and paints the textures, light and detail. Like colouring over a pencil drawing.',`<video src="${DD}blk/s02_final.mp4" muted loop playsinline autoplay></video>`],
   ['6','QC & fix','Check every frame. What comes out wrong is repaired by editing, not by generating again from zero. Logos and brand text go on in After Effects — never generated.',`<img src="${DD}blk/fin_02.jpg" alt=""><span class="ok">official lockup · added in AE</span>`]];
   return `<div class="tile six">${S.map(s=>`<div class="st"><div class="md">${s[3]}</div><div class="nb">${s[0]}</div><h4>${s[1]}</h4><p>${s[2]}</p></div>`).join('')}</div>`}
  if(kind==='bstory')return `<div class="tile bst"><div class="bmain"><img class="ov" src="${DD}blk/ov_${BOV[0]}.jpg" alt=""><div class="lab"><b>In Blender</b> · the set, the camera <i class="cam-c"></i> and its path <i class="path-c"></i></div></div>
   <div class="bside"><div class="bcam"><img class="cv" src="${DD}blk/cam_01.jpg" alt=""><div class="lab"><b>What the camera sees</b> · <span class="lens">50 mm</span></div></div><div class="bfin"><img class="fv" src="${DD}blk/fin_01.jpg" alt=""><div class="lab"><b>The spot that aired</b></div></div></div>
   <div class="btxt"><span class="tc">0.0–3.5 s</span><b class="tt">The ticket on stage</b><p class="tx"></p></div>
   <div class="bchips">${BSTORY.map((b,i)=>`<button data-i="${i}"><small>${b[0]}</small>${b[1]}</button>`).join('')}</div></div>`;
  if(kind==='cuts')return `<div class="tile cuts">${CUTS.map(c=>`<div class="crow"><b>${c[0]}</b><div class="track">${c[1].map(sg=>`<span style="left:${sg[0]/30*100}%;width:${(sg[1]-sg[0])/30*100}%"></span>`).join('')}</div><small>${c[2]}</small></div>`).join('')}<div class="crow axis"><b></b><div class="track">${[0,5,10,15,20,25,30].map(t=>`<em style="left:${t/30*100}%">${t}s</em>`).join('')}</div><small></small></div></div>`;
  if(kind==='sbmorph'){const N=['1.1a','1.1b','1.1c','1.2a','1.2b','1.2c','1.3a','1.3b','1.3c','1.4a','1.4b','1.4c','1.4d','1.5a','1.5b','1.5c','1.6a','1.6b','1.6c'];
    const A=['0.0 Ticket front','1.4 Flip to ROAD','2.6 Lagos, parachutes','4.4 Gift lands at shop','6.0 Packed shop','7.8 Push into screen','9.6 Features','12.4 Prizes on phones','14.8 Sports','16.5 Casino','18.3 Virtuals','20.0 Back into ticket','24.3 Match-cut to sign','24.9 Arena + golden tickets','26.2 Finale, pan + zoom','27.5 End card'];
    return N.map((n,i)=>{const f=String(i).padStart(2,'0');return `<div class="tile sbm" data-i="${i}">${[1,2,3,4].map(v=>`<img src="${DD}sbv/v${v}/${f}.jpg" alt="" data-v="${v}">`).join('')}${i<A.length?`<img src="${DD}sbv/v9/${f}.jpg" alt="" data-v="9">`:''}<div class="lab" data-a="${i<A.length?A[i]:''}">${n}</div></div>`}).join('')+`<div class="tile ver"><b>V1</b><small>first draft</small></div>`}
  if(kind==='formats'){const F=window.DD_FORMATS||[];const cats=[...new Set(F.map(f=>f.cat))];return `<div class="tile formats"><div class="flegend">${cats.map(c=>`<span data-c="${c}"><b>${F.filter(f=>f.cat===c).length}</b> ${c.replace('_',' ')}</span>`).join('')}</div><div class="fwrap"></div><div class="fname"></div></div>`}
  if(kind==='synergy')return `<div class="tile syn"><div class="orb c"><b>Claude</b><small>builds · plans</small></div><div class="orb g"><b>Gemini</b><small>listens · challenges</small></div>
    <svg class="braid" viewBox="0 0 1000 400" preserveAspectRatio="none"><path class="pc" d=""/><path class="pg" d=""/></svg>
    <div class="prob"></div><div class="say c"></div><div class="say g"></div><div class="res"></div>
    <div class="dec"><em>Decided together</em><ol></ol></div><div class="stat"><b>4</b> problems · <b>0</b> meetings · <b>minutes</b>, not days</div></div>`;
  if(kind==='clock')return `<div class="tile clock">${[['Nov 09','First draft','48 h feedback'],['Nov 23','ARCON clearance','legal'],['Nov 24','4K 60p master approved','every other file is cut from it'],['Dec 01','On air · everything delivered','108 files · 117 copies · 12 cities · TV · ESPN · DStv · DOOH · social']].map((r,i)=>`<div class="ck"><b>${r[0]}</b><span>${r[1]}</span><small>${r[2]}</small></div>`).join('')}<div class="ckline"><i></i></div><div class="ckwork"><div class="wh"><b>Nov 24 → Dec 01</b> · the delivery week, all of it done here</div><div class="wgrid"><div class="wk"><b>10</b><span>Masters</span><small>4K 60p · 16:9 + 9:16 · clean + titled</small></div><div class="wk"><b>7</b><span>Cutdowns</span><small>30 · 15 · 12 · 10 · 6 · 5 · 5 s, each with its own mix</small></div><div class="wk"><b>8</b><span>TV · DStv · SuperSport</span><small>25i broadcast · −23 LUFS</small></div><div class="wk"><b>13</b><span>Squeezebacks</span><small>animated frames · with and without the window</small></div><div class="wk"><b>7</b><span>ESPN</span><small>XAVC Intra · HLG + SDR · pop-ups with alpha</small></div><div class="wk"><b>32</b><span>DOOH screens</span><small>12 s · mute · 32 screen sizes</small></div><div class="wk"><b>12</b><span>Retail · AMD</span><small>with sound</small></div><div class="wk"><b>18</b><span>Social</span><small>9:16 · 4:5 · 1:1 × 30 / 15 / 6 s · subtitled</small></div><div class="wk"><b>3 + 5</b><span>LED · Transsion</span><small>wide LED · in-app splash ≤ 10 MB</small></div><div class="wk"><b>117</b><span>Location copies</span><small>renamed per screen · 12 cities</small></div></div></div><div class="cknote">The hardest part: <b>Nov 24 – 26</b> · <b>7 days</b> from the approved master to every file delivered · <b>33 days</b> from brief to on air, approvals included</div></div>`;
  if(kind==='tree'){const L=(window._deliv||[]).filter(l=>l.startsWith('BY LOCATION/')).map(l=>l.split('/').slice(1));const T={};
    L.forEach(p=>{const top=p[0],sub=p.length>2?p[1]:null;(T[top]=T[top]||{n:0,subs:{}}).n++;if(sub)T[top].subs[sub]=(T[top].subs[sub]||0)+1});
    const nice=s=>s.replace(/^Broadcast_/,'').replace(/^Online_/,'').replace(/_/g,' ').replace('DStv SuperSport','DStv · SuperSport').replace('PortHarcourt','Port Harcourt').replace('SapeleRoad','Sapele Road').replace('TVC Terrestrial','TVC terrestrial');
    const card=(k,big)=>{const t=T[k];if(!t)return'';const subs=Object.entries(t.subs);
      return `<div class="fold ${big?'lagos':''}"><div class="fh"><i class="ico"></i><b>${nice(k)}</b><em>${t.n}</em></div>${subs.length?`<div class="subs ${subs.length>4?'many':''}">${subs.map(([s,n])=>`<span><i class="ico s"></i>${nice(s)}${n>1?` <em>${n}</em>`:''}</span>`).join('')}</div>`:`<div class="subs"><span class="files">${t.n} files</span></div>`}</div>`};
    const keys=Object.keys(T);const bc=keys.filter(k=>k.startsWith('Broadcast_')),on=keys.filter(k=>k.startsWith('Online_')),ci=keys.filter(k=>!k.startsWith('Broadcast_')&&!k.startsWith('Online_')).sort((a,b)=>T[b].n-T[a].n);
    const sum=a=>a.reduce((t,k)=>t+T[k].n,0);
    return `<div class="tile tree"><div class="path"><i class="ico"></i>EXPORT Detty December <span>›</span> DELIVERY <span>›</span> <b>BY LOCATION</b> <span class="tot"><b class="cnt" data-n="${L.length}">0</b> files</span></div>
      <div class="cols3">
        <div class="grp"><div class="gh">Broadcast <em>${sum(bc)}</em></div>${bc.map(k=>card(k)).join('')}<div class="gh">Online <em>${sum(on)}</em></div>${on.map(k=>card(k)).join('')}</div>
        <div class="grp wide"><div class="gh">Out of home · ${ci.length} cities <em>${sum(ci)}</em></div>${card(ci[0],true)}</div>
        <div class="grp small"><div class="gh">&nbsp;</div><div class="minis">${ci.slice(1).map(k=>card(k)).join('')}</div></div>
      </div></div>`}
  if(kind==='aetl'){const T=window.AE_TL||{L:[],cuts:[]};const n=k=>T.L.filter(l=>l[2]===k).length;
    return `<div class="tile aetl"><div class="top"><video src="${DD}vid/v82_final.mp4" muted playsinline preload="auto"></video>
      <div class="facts"><div class="cname"><i></i>${T.comp}</div>
        <div class="nums"><div><b>${T.L.length}</b><span>layers</span></div><div><b>${n('video')}</b><span>generated clips</span></div><div><b>${n('audio')}</b><span>audio · VO · SFX · music</span></div><div><b>${T.cuts.length}</b><span>cuts on screen</span></div><div><b>${T.L.filter(l=>!l[5]).length}</b><span>switched off · older takes</span></div></div>
        <div class="now"><em>On screen now</em><ul></ul></div></div></div>
      <div class="tl"><div class="ruler"><span class="lbl">#  Layer name</span><div class="tr">${[0,5,10,15,20,25,30].map(t=>`<em style="left:${t/30*100}%">${t}s</em>`).join('')}${T.cuts.map(c=>`<i class="cut" style="left:${c/30*100}%"></i>`).join('')}<b class="ph"></b></div></div>
        <div class="rows"></div></div></div>`}
  if(kind==='cities')return `<div class="tile cities">${CITIES.map(c=>`<div class="city"><span>${c[0]}</span><i style="--w:${c[1]/46*100}%"></i><b>${c[1]}</b></div>`).join('')}</div>`;
}
let pageN=0;
function pracScene(c,P,j,tot,kOver){
  const k=kOver!=null?kOver:PSTEP[c.id];const s=document.createElement('section');s.className='scene prac';s.dataset.kind='prac';s.dataset.title=c.name+' · Detty December';if(P.sound)s.dataset.sound=1;if(P.special)s.dataset.special=P.special;
  s.innerHTML=`<div class="ph"><div><div class="kick">${P.kick?P.kick:P.late?`Detty December · ${c.name} · back on stage`:`Detty December · step ${String(k+1).padStart(2,'0')} · ${c.name}${tot>1?` · ${j+1}/${tot}`:''}`}</div><h3>${P.title}</h3></div><p class="cap">${P.cap}</p>${P.big?`<div class="big"><b data-n="${P.big[0]}">0</b><small>${P.big[1]}</small></div>`:''}</div>
   <div class="grid ${P.g}">${P.special?special(P.special):P.items.map(tile).join('')}</div>
   <div class="pipe">${PIPE.map((x,i)=>`<span class="${i<k?'done':i===k?'now':''}">${x}</span>`).join('')}</div>`;
  return s;
}
const before=document.getElementById('chars-anchor');
/* 23 Dec · pages taken out because the ones around them say the same thing. Delete a name here to bring its page back */
const CUT=new Set(['How we prompt now','Every screen','All together','Every credit, approved','From animatic to v77','The machine behind it','The brief','From 720p to 4K','Quality control, frame by frame','From v1 to v82','Six steps, one shot','The result','Where it all comes together']);
/* ?talk: the shorter cut for a room that does not make video. The full site stays as it is */
const TALK=/[?&]talk\b/.test(location.search);
if(TALK)['Three masters, every cut','Every city, its own folder','The structure: ABCD','The camera, before the picture','One prompt, built block by block'].forEach(t=>CUT.add(t));
CHARS.forEach(c=>{PRAC[c.id]=PRAC[c.id].filter(P=>!CUT.has(P.title))});
document.querySelectorAll('.scene[data-title]').forEach(e=>{if(CUT.has(e.dataset.title))e.remove()});
const LATE={};CHARS.forEach(c=>PRAC[c.id].forEach(P=>{if(P.late)(LATE[P.late]=LATE[P.late]||[]).push([c,P])}));
CHARS.forEach((c,i)=>{app.insertBefore(charScene(c,i),before);const own=PRAC[c.id].filter(P=>!P.late);
  /* v3: the fusion plays right when Gemini is introduced (after his page, before his practice pages) */
  if(c.id==='gemini'){const f=document.createElement('section');f.className='scene film fusion';f.dataset.kind='film';f.dataset.sound=1;f.dataset.title='The fusion · Claude × Gemini';
    f.innerHTML=`<video src="media/fusion/fusion_v02.mp4?v=1" playsinline preload="auto"></video><div class="fcap2"><div class="kick">Claude × Gemini</div><h2>Two conductors.<br>One mind.</h2><p>Claude writes and plans. Gemini watches and listens. Together they lead the whole orchestra.</p></div><button class="replay" type="button">↺ Play again</button>`;
    app.insertBefore(f,before)}
  if(c.id==='stage')(LATE.stage||[]).forEach(([cc,P])=>app.insertBefore(pracScene(cc,P,0,1,PSTEP.stage),before));
  own.forEach((P,j)=>app.insertBefore(pracScene(c,P,j,own.length),before));
  if(c.id==='dj')(LATE.dj||[]).forEach(([cc,P])=>app.insertBefore(pracScene(cc,P,0,1,PSTEP.dj),before));});
document.querySelector('.chips').innerHTML=SKILLS.map(s=>`<span class="${HOT.has(s)?'hot':''}">${s}</span>`).join('');

/* background hex dust */
(function(){const cv=document.createElement('canvas');cv.id='dust';document.body.prepend(cv);const x=cv.getContext('2d');let W,H,P=[];
 function rs(){W=cv.width=innerWidth;H=cv.height=innerHeight}rs();addEventListener('resize',rs);
 for(let i=0;i<46;i++)P.push({x:Math.random(),y:Math.random(),r:2+Math.random()*5,v:.00005+Math.random()*.00018,a:.06+Math.random()*.22});
 (function f(){requestAnimationFrame(f);if(innerWidth<820)return;x.clearRect(0,0,W,H);x.fillStyle='#00DA74';for(const p of P){p.y-=p.v*16;if(p.y<-.05)p.y=1.05;x.globalAlpha=p.a;const cx=p.x*W,cy=p.y*H,r=p.r;x.beginPath();for(let k=0;k<6;k++){const a=Math.PI/3*k+Math.PI/6;x.lineTo(cx+r*Math.cos(a),cy+r*Math.sin(a))}x.fill()}})();})();

/* turntables */
const TURNS={};
function loadTurn(name){if(TURNS[name])return TURNS[name];const t={imgs:[],f:0};for(let i=0;i<40;i++){const im=new Image();im.src=`media/turn/${name}/f_${String(i).padStart(2,'0')}.jpg`;t.imgs.push(im)}return TURNS[name]=t}
document.querySelectorAll('canvas[data-turn]').forEach(cv=>{
  const t=loadTurn(cv.dataset.turn),ctx=cv.getContext('2d');let drag=null,auto=true,last=0;
  cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,f:t.f};auto=false;cv.setPointerCapture(e.pointerId)});
  cv.addEventListener('pointermove',e=>{if(drag)t.f=((drag.f-Math.round((e.clientX-drag.x)/12))%40+40)%40});
  cv.addEventListener('pointerup',()=>{drag=null;setTimeout(()=>auto=true,1500)});
  (function loop(ts){requestAnimationFrame(loop);if(!cv.closest('.scene').classList.contains('on'))return;
    if(auto&&ts-last>85){t.f=(t.f+1)%40;last=ts}const im=t.imgs[t.f];if(im.complete&&im.naturalWidth)ctx.drawImage(im,0,0,600,750)})(0);
});

/* mouse parallax */
let mx=0,my=0;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
addEventListener('pointermove',()=>{const s=scenes[cur];if(!s||s.dataset.kind!=='char')return;
  if(!s._q)s._q=[gsap.quickTo(s.querySelector('.left'),'x',{duration:1.2,ease:'power3'}),gsap.quickTo(s.querySelector('.bigname'),'x',{duration:1.6,ease:'power3'})];
  s._q[0](mx*-24);s._q[1](mx*60)});

/* 360 orbits: even 30 fps cadence (playbackRate 1.25, no new frames), crossfaded loop, turn SFX that follows the speed of the turn */
const SFXC={};function sfx(n){return SFXC[n]||(SFXC[n]=Object.assign(new Audio('media/orbit/sfx/'+n+'.mp3'),{preload:'auto'}))}
const ORATE=1.25;
function orbitRun(s,L){const vs=s.querySelectorAll('.fig.orbit video');if(vs.length<2)return;let cur=vs[0],nxt=vs[1];const snd=sfx(s.dataset.view);
  gsap.set(cur,{opacity:1});gsap.set(nxt,{opacity:0});
  let first=true;/* the turn is heard once, then the page is silent for the speaker */const start=v=>{v.defaultPlaybackRate=ORATE;v.playbackRate=ORATE;v.currentTime=0;v.play().catch(()=>{});if(soundOn&&first){first=false;snd.currentTime=0;snd.play().catch(()=>{})}};
  start(cur);let raf;const tick=()=>{if(cur.duration&&cur.currentTime>cur.duration-0.5){start(nxt);gsap.to(nxt,{opacity:1,duration:.45,ease:'none'});gsap.to(cur,{opacity:0,duration:.45,ease:'none'});[cur,nxt]=[nxt,cur]}raf=requestAnimationFrame(tick)};
  raf=requestAnimationFrame(tick);L.push({kill:()=>{cancelAnimationFrame(raf);vs.forEach(v=>v.pause());snd.pause()}})}
/* fit the right column to small screens */
function fitRight(s){const R=s.querySelector('.right');if(!R)return;R.style.zoom=1;const avail=innerHeight-150;let h=0;[...R.children].forEach(c=>h+=c.offsetHeight+18);if(h>avail)R.style.zoom=Math.max(.8,avail/h)}
addEventListener('resize',()=>{const s=scenes[cur];s&&fitRight(s)});
/* sound */
let soundOn=false;/* 23 Dec: Wagner plays only inside the finale film. The site has its own sound (audio/site) */const music=new Audio('audio/site/opening_B_v01.mp3?v=1');music.preload='none';
const sb=document.getElementById('sound');sb.onclick=()=>{soundOn=!soundOn;sb.classList.toggle('on',soundOn);sb.textContent=soundOn?'Sound on':'Sound off';const s=scenes[cur];if(s){s.querySelectorAll('video').forEach(v=>v.muted=!(soundOn&&s.dataset.sound));if(!soundOn)music.pause()}};
/* 23 Dec · the talk opens on the delivery: Media Encoder and all his pages, then the director switch. Later that night: the brief goes first, right before them */
(()=>{const all=[...document.querySelectorAll('.scene')],brief=all.find(s=>s.dataset.title==='The orchestra');let ref=brief;const st=all.find(s=>s.dataset.id==='stage'),out=[];
  for(let e=st;e&&(e===st||e.dataset.kind==='prac');e=e.nextElementSibling)out.push(e);
  const sw=document.querySelector('.scene.dsw');if(sw)out.push(sw);
  out.forEach(e=>{e.dataset.block='delivery';ref.after(e);ref=e;if(e.dataset.kind==='prac'){const k=e.querySelector('.kick');if(k)k.textContent='Detty December · the delivery';e.dataset.title='Media Encoder · Detty December'}});
  /* 23 Dec: right after the spot, before the brief: what it would have cost, why it could not be filmed, and with what it was made */
  ['trio','bill','impossible','reach'].forEach(k=>{const e=document.querySelector('.scene[data-kind="'+k+'"]');if(e)brief.before(e)});
  {const w=document.querySelector('.scene[data-kind="wall"]'),c=document.querySelector('.scene.char[data-id="claude"]');if(w&&c)c.after(w)}
  if(TALK){const cr=document.querySelector('.scene[data-kind="credits"]');
    if(cr){const e=document.createElement('section');e.className='scene full';e.dataset.title='What comes next';e.innerHTML='<img class="img" src="blender/stage_v06_real_hall.jpg" alt=""><div class="shade"></div><div class="copy"><div class="kick">From brief to on air</div><h2>One campaign:<br>33 days.</h2><p style="font-size:clamp(26px,3vw,60px);font-weight:900;color:var(--green)">2027: how many?</p></div>';cr.before(e)}}
  const ch=[...document.querySelectorAll('.scene.char')];ch.forEach((s,i)=>s.querySelector('.idx').textContent=String(i+1).padStart(2,'0')+' / '+String(ch.length).padStart(2,'0'))})();
/* deck */
const scenes=[...document.querySelectorAll('.scene')];let cur=-1,busy=false;
const nav=document.querySelector('nav');scenes.forEach((s,i)=>{const d=document.createElement('i');d.onclick=()=>go(i);nav.appendChild(d)});
/* page index: titles for every scene, a tooltip on the dots, and a full table of contents (button or M key) */
const sInfo=scenes.map((s,i)=>{let ch,t;if(s.dataset.kind==='prac'){ch=s.dataset.title.split(' · ')[0];t=(s.querySelector('h3')||{}).textContent}else if(s.dataset.id){const c=CHARS.find(c=>c.id===s.dataset.id);ch=c?c.name:'';t=c?c.name+' · '+(c.role||c.inst||'the musician'):''}else{ch='The Symphony';t=s.dataset.title||((s.querySelector('h2')||{}).textContent||'').trim()}
  const im=s.querySelector('img[src]');const v=s.querySelector('video[src]');return{i,ch,t:(t||'').replace(/\s+/g,' ').trim(),img:im?im.getAttribute('src'):null,vid:!im&&v?v.getAttribute('src'):null}});
const tip=document.createElement('div');tip.id='navtip';document.body.appendChild(tip);
[...nav.children].forEach((d,i)=>{d.onmouseenter=()=>{const r=d.getBoundingClientRect();tip.innerHTML=`<b>${i+1}</b> ${sInfo[i].t}<small>${sInfo[i].ch}</small>`;tip.style.top=(r.top+r.height/2)+'px';tip.style.right=(innerWidth-r.left+14)+'px';tip.classList.add('on')};d.onmouseleave=()=>tip.classList.remove('on')});
const toc=document.createElement('div');toc.id='toc';
const chs=[];sInfo.forEach(x=>{let g=chs[chs.length-1];if(!g||g.ch!==x.ch){g={ch:x.ch,items:[]};chs.push(g)}g.items.push(x)});
toc.innerHTML=`<div class="th"><b>All pages</b><input type="search" placeholder="Search a page…  (Esc to close)"><button class="tx" type="button" aria-label="Close">✕</button></div><div class="tg">${chs.map(g=>`<div class="tc"><h5>${g.ch}</h5>${g.items.map(x=>`<a data-i="${x.i}">${x.img?`<img src="${x.img}" alt="" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'ni'}))">`:x.vid?`<video src="${x.vid}#t=1" muted preload="metadata"></video>`:'<span class="ni"></span>'}<span class="nt"><em>${x.i+1}</em>${x.t}</span></a>`).join('')}</div>`).join('')}</div>`;
document.body.appendChild(toc);
const tocOpen=o=>{toc.classList.toggle('on',o);if(o){wakeVids(toc,'metadata');toc.querySelectorAll('a').forEach(a=>a.classList.toggle('cur',+a.dataset.i===cur));const c=toc.querySelector('a.cur');if(c)c.scrollIntoView({block:'center'});const inp=toc.querySelector('input');inp.value='';filt('');setTimeout(()=>inp.focus(),50)}};
const filt=q=>{q=q.toLowerCase();toc.querySelectorAll('.tc').forEach(c=>{let n=0;c.querySelectorAll('a').forEach(a=>{const ok=!q||a.textContent.toLowerCase().includes(q)||c.querySelector('h5').textContent.toLowerCase().includes(q);a.style.display=ok?'':'none';n+=ok});c.style.display=n?'':'none'})};
toc.querySelector('input').oninput=e=>filt(e.target.value);
toc.querySelector('input').onkeydown=e=>{e.stopPropagation();if(e.key==='Enter'){const a=[...toc.querySelectorAll('a')].find(a=>a.style.display!=='none');if(a)a.click()}if(e.key==='Escape')tocOpen(false)};
toc.querySelectorAll('a').forEach(a=>a.onclick=()=>{tocOpen(false);go(+a.dataset.i)});
/* v3 · fast first load: no video downloads until its page is (about to be) on screen */
document.querySelectorAll('video[src]').forEach(v=>{if(v.closest('.ci'))return;v.dataset.src=v.getAttribute('src');v.removeAttribute('src');v.preload='none'});
/* pictures too: only the first pages load at once, the rest when their page comes up (and the page list when it opens) */
scenes.forEach((sc,i)=>{if(i>2)sc.querySelectorAll('img[src]').forEach(im=>{im.dataset.src=im.getAttribute('src');im.removeAttribute('src')})});
toc.querySelectorAll('img[src]').forEach(im=>{im.dataset.src=im.getAttribute('src');im.removeAttribute('src')});
function wakeVids(s,pre){if(!s)return;s.querySelectorAll('img[data-src]').forEach(im=>{im.src=im.dataset.src;delete im.dataset.src});
  s.querySelectorAll('video[data-src]').forEach(v=>{v.preload=pre||'auto';v.src=v.dataset.src;delete v.dataset.src})}
window.wakeVids=wakeVids;
toc.querySelector('.tx').onclick=()=>tocOpen(false);
toc.addEventListener('wheel',e=>e.stopPropagation(),{passive:true});
const mb=document.createElement('button');mb.id='menu';mb.type='button';mb.title='All pages (M)';mb.innerHTML='<i></i><i></i><i></i>';mb.onclick=()=>tocOpen(!toc.classList.contains('on'));document.querySelector('.arrows').prepend(mb);
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;if(e.key==='m'||e.key==='M'){e.preventDefault();tocOpen(!toc.classList.contains('on'))}else if(e.key==='Escape'&&toc.classList.contains('on'))tocOpen(false)},{capture:true});

const loops=new Map();
/* leaving mid-entrance: finish the entrance first, or the page comes back half transparent */
function killLoops(s){(loops.get(s)||[]).forEach(t=>{if(t.totalDuration&&t.totalDuration()<200&&t.progress()<1)t.progress(1,true);t.kill()});loops.set(s,[])}
function enter(s){{const i=scenes.indexOf(s);wakeVids(s);wakeVids(scenes[i+1]);wakeVids(scenes[i+2],'metadata')}
  killLoops(s);const L=loops.get(s);const tl=gsap.timeline();
  if(s.dataset.kind==='char'){
    fitRight(s);
    const R=s.querySelector('.right'),fig=s.querySelector('.fig')||s.querySelector('canvas'),beam=s.querySelector('.beam'),big=s.querySelector('.bigname'),floor=s.querySelector('.floor');
    gsap.set(fig,{clipPath:'polygon(50% 50%,50% 50%,50% 50%,50% 50%,50% 50%,50% 50%)'});
    tl.fromTo(beam,{opacity:0},{opacity:1,duration:.08,repeat:3,yoyo:true,ease:'none'},.1).to(beam,{opacity:1,duration:.3},.45)
      .fromTo(floor,{opacity:0,scale:.4},{opacity:1,scale:1,duration:.9,ease:'expo.out'},.3)
      .to(fig,{clipPath:'polygon(50% -30%,130% 10%,130% 90%,50% 130%,-30% 90%,-30% 10%)',duration:1.1,ease:'expo.inOut'},.35)
      .fromTo(fig,{scale:1.12,opacity:0},{scale:1,opacity:1,duration:1.2,ease:'expo.out'},.35)
      .fromTo(big,{opacity:0,xPercent:-6},{opacity:1,xPercent:0,duration:1.6,ease:'power3.out'},.2)
      .from(R.querySelector('.idx'),{opacity:0,y:10,duration:.4},.6)
      .from(R.querySelector('.kick'),{opacity:0,x:-30,duration:.5},.7);
    const nm=R.querySelector('.nm');const txt=nm.dataset.t||(nm.dataset.t=nm.textContent);const words=txt.split(' ');
    const mw=Math.max(...words.map(w=>w.length));let fs=Math.min(5.4,34/(mw*0.68));if(txt.length>12)fs=Math.min(fs,3.9);R.querySelector('h2').style.fontSize=fs+'vw';
    nm.innerHTML=words.map(w=>`<span style="display:inline-block;white-space:nowrap">${[...w].map(ch=>`<span class="ch" style="display:inline-block">${ch}</span>`).join('')}</span>`).join(' ');
    tl.from(nm.querySelectorAll('.ch'),{opacity:0,y:80,rotateX:-90,duration:.7,stagger:.035,ease:'back.out(1.6)'},.8)
      .from(R.querySelector('small'),{opacity:0,x:-20,duration:.5},1.2)
    const sp=R.querySelector('.simple');if(!sp.dataset.split){sp.innerHTML=sp.textContent.trim().split(/\s+/).map(w=>`<span class="w">${w}</span>`).join(' ');sp.dataset.split=1}
    const lis=R.querySelectorAll('li');
    tl.from(sp.querySelectorAll('.w'),{opacity:0,y:18,filter:'blur(8px)',duration:.6,stagger:.045,ease:'power2.out'},1.35)
      .addLabel('sk','>-0.2');
    lis.forEach((li,k)=>{const t=li.querySelector('.t');
      tl.from(t,{yPercent:110,duration:.6,ease:'expo.out'},'sk+='+(k*.55))
        .from(li,{'--x':0,duration:.01},'sk+='+(k*.55))
        .fromTo(li,{color:'#ffffff',textShadow:'0 0 18px rgba(0,218,116,.65)'},{color:'#cfd5e6',textShadow:'0 0 0 rgba(0,218,116,0)',duration:1.1,ease:'power2.out'},'sk+='+(k*.55+.35))});
    tl
      .from(R.querySelector('.count'),{opacity:0,duration:.5},'>-0.1');
    L.push(gsap.to(big,{xPercent:-33.3,duration:40,ease:'none',repeat:-1}));
    L.push(gsap.to(floor,{scaleX:1.08,opacity:.75,duration:1.8,yoyo:true,repeat:-1,ease:'sine.inOut',delay:1.2}));
    L.push(gsap.to(beam,{opacity:.75,duration:2.2,yoyo:true,repeat:-1,ease:'sine.inOut',delay:1.2}));
    L.push(gsap.to(fig,{y:-8,duration:2.6,yoyo:true,repeat:-1,ease:'sine.inOut',delay:1.4}));
    orbitRun(s,L);if(soundOn){const ap=sfx('appear');L.push(gsap.delayedCall(.35,()=>{ap.currentTime=0;ap.play().catch(()=>{})}))}
    const v=s.querySelectorAll('.fig img');
    if(v.length){gsap.set(v,{opacity:0});gsap.set(v[0],{opacity:1});
      const vt=gsap.timeline({repeat:-1,delay:1.6});
      v.forEach((im,k)=>{const nx=v[(k+1)%v.length];
        vt.to(im,{scaleX:.86,opacity:0,duration:.35,ease:'power2.in'},k*2.6+2.2).fromTo(nx,{scaleX:.86,opacity:0},{scaleX:1,opacity:1,duration:.35,ease:'power2.out',immediateRender:false},k*2.6+2.4)});
      L.push(vt);}
  }else if(s.dataset.kind==='prac'){
    tl.from(s.querySelector('.kick'),{opacity:0,x:-30,duration:.5},.1).from(s.querySelector('h3'),{opacity:0,y:40,duration:.7,ease:'power3.out'},.2)
      .from(s.querySelector('.cap'),{opacity:0,y:20,duration:.7},.45)
      .from(s.querySelectorAll('.tile'),{opacity:0,y:40,scale:.96,duration:.7,stagger:s.querySelector('.wall,.sheets')?.04:.18,ease:'power3.out'},.6)
      .from(s.querySelectorAll('.pipe span'),{opacity:0,duration:.3,stagger:.04},.4);
    s.querySelectorAll('video').forEach(v=>{v.preload='auto';v.muted=!(soundOn&&s.dataset.sound);v.currentTime=0;v.play().catch(()=>{})});
    s.querySelectorAll('.msg').forEach((m,k)=>tl.from(m,{opacity:0,y:20,duration:.5},1+k*1.1));
    s.querySelectorAll('.code').forEach((el,k)=>{const full=decodeURIComponent(el.dataset.type);const plain=full.replace(/<[^>]+>/g,'');const o={n:0};el._u=0;
      L.push(el._tw=gsap.to(o,{n:plain.length,duration:plain.length/(plain.length>900?170:70),delay:.9+k*1.5,ease:'none',onUpdate:()=>{let n=Math.floor(o.n),out='',i=0,c=0;while(i<full.length&&c<n){if(full[i]==='<'){const j=full.indexOf('>',i);out+=full.slice(i,j+1);i=j+1}else{out+=full[i++];c++}}
        if((out.match(/<span/g)||[]).length>(out.match(/<\/span>/g)||[]).length)out+='</span>';el.innerHTML=out+'<span class="cur"></span>';if(!el._u)el.scrollTop=el.scrollHeight}}))});
    s.querySelectorAll('.tile.aud').forEach(t=>{if(t._b)return;t._b=1;const au=new Audio(t.dataset.src);const bars=[...t.querySelectorAll('.bars i')];let raf;
      const anim=()=>{bars.forEach(b=>b.style.height=(12+Math.random()*88)+'%');raf=setTimeout(anim,110)};
      t.onclick=()=>{const on=!t.classList.contains('play');document.querySelectorAll('.tile.aud.play').forEach(o=>o.click&&o!==t&&o.click());
        if(on){au.currentTime=0;au.play();t.classList.add('play');t.querySelector('button').textContent='❚❚';anim()}else{au.pause();t.classList.remove('play');t.querySelector('button').textContent='▶';clearTimeout(raf);bars.forEach(b=>b.style.height='12%')}};
      au.onended=()=>t.classList.contains('play')&&t.onclick();
      L.push({kill:()=>{if(t.classList.contains('play'))t.onclick()}})});
    if(s.dataset.special==='sbmorph'){const tiles=[...s.querySelectorAll('.tile.sbm')],vb=s.querySelector('.tile.ver b'),vs=s.querySelector('.tile.ver small'),labs=s.querySelectorAll('.tile.sbm .lab');
      const show=v=>tiles.forEach(t=>t.querySelectorAll('img').forEach(im=>im.style.opacity=+im.dataset.v===v?1:0));show(1);gsap.set(labs,{opacity:0});s.querySelector('.tile.ver').classList.remove('ok');
      tiles.forEach(t=>{t.style.display='';gsap.set(t,{scale:1,opacity:1})});labs.forEach(l=>{if(!l.dataset.n)l.dataset.n=l.textContent;l.textContent=l.dataset.n});
      const names={1:'first draft',2:'second pass',3:'third pass',4:'fourth pass',9:'approved'};
      const step=(v,at)=>{tiles.forEach((t,i)=>{const T=at+i*.03,gone=v===9&&!t.querySelector('img[data-v="9"]');
          if(gone){tl.to(t,{scale:0,opacity:0,duration:.25,ease:'power2.in'},T).add(()=>{t.style.display='none'},T+.26);return}
          tl.to(t,{rotateY:90,duration:.14,ease:'power2.in'},T).add(()=>{t.querySelectorAll('img').forEach(im=>im.style.opacity=+im.dataset.v===v?1:0);if(v===9){const l=t.querySelector('.lab');l.textContent=l.dataset.a}},T+.14).to(t,{rotateY:0,duration:.16,ease:'power2.out'},T+.14)});
        tl.add(()=>{vb.textContent='V'+v;vs.textContent=names[v];if(v===9)s.querySelector('.tile.ver').classList.add('ok');gsap.fromTo(vb,{scale:1.5},{scale:1,duration:.5,ease:'back.out(3)'})},at+.3)};
      step(2,1.8);step(3,2.9);step(4,4.0);step(9,5.3);tl.to(labs,{opacity:1,duration:.4,stagger:.02},6.4);}
    if(s.dataset.special==='cuts')tl.from(s.querySelectorAll('.crow .track span'),{scaleX:0,transformOrigin:'left',duration:.6,stagger:.12,ease:'power3.out'},.9);
    if(s.dataset.special==='aetl')aeTimeline(s,L);
    if(s.dataset.special==='bstory')bStory(s,L);
    if(s.dataset.special==='pbuild')pBuild(s,L);
    if(s.dataset.special==='onecomp'){const vs=[...s.querySelectorAll('.onecomp video')];vs.forEach(v=>{v.currentTime=0;v.play().catch(()=>{})});tl.from(s.querySelectorAll('.onecomp .oc'),{opacity:0,scale:.92,duration:.6,stagger:.15,ease:'power3.out'},.7).from(s.querySelectorAll('.ocbar span'),{opacity:0,y:12,stagger:.15,duration:.4},1.4);L.push({kill:()=>vs.forEach(v=>v.pause())})}
    if(s.dataset.special==='fanout'&&typeof fanOut==='function')L.push(fanOut(s));
    if(s.dataset.special==='upscale'&&typeof upScale==='function')L.push(upScale(s));
    if(s.dataset.special==='abcd'&&typeof abcdRun==='function')L.push(abcdRun(s));
    if(s.dataset.special==='qc'&&typeof qcRun==='function')L.push(qcRun(s));
    if(s.dataset.special==='onepic')L.push(onePicRun(s));
    if(s.dataset.special==='gevo'||s.dataset.special==='vevo')L.push(evoRun(s,s.dataset.special));
    if(s.dataset.special==='six'){tl.from(s.querySelectorAll('.six .st'),{opacity:0,y:30,duration:.55,stagger:.22,ease:'power3.out'},.8);s.querySelectorAll('.six video').forEach(v=>{v.currentTime=0;v.play().catch(()=>{})})}
    if(s.dataset.special==='tree'){tl.from(s.querySelectorAll('.tree .fold'),{opacity:0,y:20,duration:.45,stagger:.06,ease:'power3.out'},.7).from(s.querySelectorAll('.tree .subs span'),{opacity:0,duration:.25,stagger:.008},1.1);
      const c=s.querySelector('.tree .cnt');if(c){const o={n:0};L.push(gsap.to(o,{n:+c.dataset.n,duration:2.4,delay:.9,ease:'power2.out',onUpdate:()=>c.textContent=Math.round(o.n)}))}}
    if(s.dataset.special==='cities')tl.from(s.querySelectorAll('.city i'),{scaleX:0,duration:.8,stagger:.06,ease:'power3.out'},.9);
    if(s.dataset.special==='formats'){const w=s.querySelector('.fwrap'),nm=s.querySelector('.fname');const F=(window.DD_FORMATS||[]).slice().sort((x,y)=>y.w*y.h-x.w*x.h);w.innerHTML='';
      const area=F.reduce((t,d)=>t+d.w*d.h,0);const sc=Math.sqrt((w.clientWidth*w.clientHeight*.42)/area);
      F.forEach(d=>{const e=document.createElement('div');e.className='f';e.dataset.c=d.cat;e.style.width=Math.max(10,d.w*sc)+'px';e.style.height=Math.max(10,d.h*sc)+'px';e.style.backgroundImage=`url('${d.img}')`;
        e.onmouseenter=()=>{nm.innerHTML=`<b>${d.w}×${d.h}</b> · ${d.cat.replace('_',' ')} · ${d.name}`;fLoupe(s,d,e)};e.onmouseleave=()=>fLoupe(s,null);w.appendChild(e)});
      s.querySelectorAll('.flegend span').forEach(sp=>{sp.onmouseenter=()=>w.classList.add('dim')||w.querySelectorAll('.f').forEach(f=>f.classList.toggle('hi',f.dataset.c===sp.dataset.c));sp.onmouseleave=()=>{w.classList.remove('dim');w.querySelectorAll('.f').forEach(f=>f.classList.remove('hi'))}});
      [...w.children].forEach((e,i)=>e.style.animationDelay=(.6+i*.022)+'s');w.classList.remove('pop');void w.offsetWidth;w.classList.add('pop')}
    if(s.dataset.special==='clock'){tl.from(s.querySelectorAll('.ckwork .wk'),{opacity:0,y:20,stagger:.12,duration:.5,ease:'power3.out'},2.2);tl.from(s.querySelectorAll('.ck'),{opacity:0,y:30,stagger:.35,duration:.6,ease:'power3.out'},.8).fromTo(s.querySelector('.ckline i'),{scaleX:0},{scaleX:1,duration:1.8,ease:'power2.inOut'},.8).from(s.querySelector('.cknote'),{opacity:0,y:20,duration:.6},2.8)}
    if(s.dataset.special==='synergy')synergy(s,tl,L);
    const b=s.querySelector('.big b');if(b){const o={n:0};L.push(gsap.to(o,{n:+b.dataset.n,duration:2.2,delay:.8,ease:'power2.out',onUpdate:()=>b.textContent=Math.round(o.n)}))}
  }else if(s.dataset.kind==='finale'){
    const vids=[...s.querySelectorAll('.scr video')],steps=JSON.parse(s.dataset.steps),stepEl=s.querySelector('.step');let k=0;
    tl.from(s.querySelector('.stage'),{scale:1.15,duration:2.5,ease:'power2.out'}).from(s.querySelector('.fcap').children,{opacity:0,y:30,stagger:.2,duration:.8},.6);
    const playK=()=>{vids.forEach((v,i)=>{gsap.to(v,{opacity:i===k?1:0,duration:.6});if(i===k){v.currentTime=0;v.muted=true;v.play().catch(()=>{})}else v.pause()});stepEl.textContent=steps[k];gsap.fromTo(stepEl,{opacity:0,y:10},{opacity:1,y:0,duration:.5})};
    playK();const iv=setInterval(()=>{k=Math.min(k+1,vids.length-1);playK();if(k===vids.length-1)clearInterval(iv)},5200);L.push({kill:()=>clearInterval(iv)});
  }else if(s.dataset.kind==='credits'){L.push(creditsRun(s));
  }else if(s.dataset.kind==='trio'){L.push(trioRun(s));
  }else if(s.dataset.kind==='bill'){L.push(billRun(s));
  }else if(s.dataset.kind==='reach'){L.push(reachRun(s));
  }else if(s.dataset.kind==='film'){
    const v=s.querySelector('video'),cap=s.querySelector('.fcap2'),rp=s.querySelector('.replay');
    const play=()=>{v.currentTime=0;v.muted=!soundOn;v.play().catch(()=>{v.muted=true;v.play().catch(()=>{})});gsap.fromTo(cap,{opacity:0,y:30},{opacity:1,y:0,duration:.8,delay:.3});gsap.to(cap,{opacity:0,duration:.8,delay:3.2});gsap.set(rp,{opacity:0,pointerEvents:'none'})};
    v.onended=()=>gsap.to(rp,{opacity:1,pointerEvents:'auto',duration:.5});rp.onclick=play;v.onclick=()=>v.paused?v.play():v.pause();
    play();L.push({kill:()=>v.pause()});if(s.classList.contains('spot'))L.push(whereRun(s,v));
  }else if(s.dataset.kind==='impossible'){
    const v=s.querySelector('video');v.currentTime=0;v.muted=!soundOn;v.play().catch(()=>{});
    tl.from(s.querySelectorAll('.copy>*:not(ul):not(.ai)'),{opacity:0,y:30,duration:.7,stagger:.15,ease:'power3.out'},.3).from(s.querySelectorAll('.need li'),{opacity:0,x:-30,duration:.5,stagger:.25,ease:'power3.out'},1.2)
      .from(s.querySelector('.ai'),{opacity:0,y:20,duration:.6},2.6);
  }else if(s.dataset.kind==='wall'){
    tl.from(s.querySelector('h2'),{opacity:0,y:30,duration:.6}).from(s.querySelectorAll('.chips span'),{opacity:0,scale:.6,duration:.3,stagger:.02,ease:'back.out(2)'},.3);
  }else{
    const c=s.querySelector('.copy')||s;tl.from(c.children,{opacity:0,y:40,duration:.8,stagger:.15,ease:'power3.out'},.2);
    const img=s.querySelector('.img');if(img)L.push(gsap.fromTo(img,{scale:1.12},{scale:1,duration:14,ease:'none'}));
    const vid=s.querySelector('video');if(vid){vid.currentTime=0;vid.play().catch(()=>{})}
    const br=s.querySelector('.brief');if(br){const p1=br.querySelector('.p1'),p2=br.querySelector('.p2');br._st=0;
      gsap.set(br,{x:0,scale:1,xPercent:0});
      tl.fromTo(p2,{x:'60vw',rotate:18,opacity:0},{x:'7%',y:'3%',rotate:5,opacity:1,duration:1.1,ease:'expo.out'},.5)
        .fromTo(p1,{x:'60vw',rotate:-14,opacity:0},{x:0,y:0,rotate:-2,opacity:1,duration:1.2,ease:'expo.out'},.7);
      if(!br._b){br._b=1;br.onclick=()=>{br._st=(br._st+1)%3;const st=br._st;
        const cx=innerWidth/2-(br.getBoundingClientRect().left+br.offsetWidth/2)/1;
        if(st===1){/* v3: the open brief grows to 82vw × 92vh, centred — the text is about 1.6× bigger; wheel scrolls it up and down */
          gsap.to(br,{width:'82vw',height:'92vh',x:'-3.5vw',scale:1,duration:.8,ease:'expo.inOut',onComplete:()=>{if(br._st!==1)return;
            br.querySelectorAll('.pg img').forEach(im=>{const hid=window.briefHid?briefHid(im):im.offsetHeight-.105*im.offsetWidth-im.parentNode.offsetHeight+60;if(hid>0)gsap.to(im,{y:-hid,duration:hid/22,ease:'none',delay:1.2})})}});
          gsap.to(p1,{rotate:0,duration:.6});gsap.to(p2,{rotate:0,x:0,y:0,duration:.6})}
        else if(st===2){gsap.timeline().to(p1,{x:'-110%',rotate:-8,duration:.5,ease:'power3.in'}).set(p1,{zIndex:0}).set(p2,{zIndex:2}).to(p1,{x:0,rotate:0,duration:.5,ease:'power3.out'})}
        else{gsap.set([p1,p2],{zIndex:''});gsap.killTweensOf(br.querySelectorAll('.pg img'));gsap.to(br.querySelectorAll('.pg img'),{y:0,duration:.8,ease:'expo.inOut'});gsap.to(br,{x:0,scale:1,width:'min(54vw, calc(93vw - 660px))',height:'84vh',duration:.8,ease:'expo.inOut',onComplete:()=>gsap.set(br,{clearProps:'width,height'})});gsap.to(p1,{rotate:-2,duration:.6});gsap.to(p2,{rotate:5,x:'7%',y:'3%',duration:.6})}}}}
  }
}
/* After Effects: the real v75 comp, every layer, synced to the spot */
const LABC=['#8a8f99','#B53838','#E4D84C','#A9CBC7','#E5BCC9','#A9A9CA','#E7C19E','#B3C7B3','#677DE0','#4AA44C','#8E2C9A','#E8920D','#7F452A','#F46DD6','#3DA2A5','#A89677','#1E401E'];
function aeTimeline(s,L){const T=window.AE_TL;if(!T)return;const R=s.querySelector('.aetl .rows'),v=s.querySelector('.aetl video'),ph=s.querySelector('.aetl .ph'),now=s.querySelector('.aetl .now ul');
  const esc=x=>String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;');
  R.innerHTML='<div class="inner">'+T.L.map(l=>`<div class="row ${l[5]?'':'off'} t-${l[2]}"><span class="nm"><i style="background:${LABC[l[6]]||LABC[0]}"></i><b>${l[0]}</b> ${esc(l[1])}</span><div class="tr"><span class="bar" style="left:${Math.max(0,l[3])/T.dur*100}%;width:${Math.max(.3,(Math.min(l[4],T.dur)-Math.max(0,l[3]))/T.dur*100)}%;background:${LABC[l[6]]||LABC[0]}"></span></div></div>`).join('')+`<b class="ph2"></b></div>`;
  const ph2=R.querySelector('.ph2');const rows=[...R.querySelectorAll('.row')];
  const fitV=()=>{const top=s.querySelector('.aetl .top');const h=top.clientHeight-24;v.style.height=h+'px';v.style.width=(h*16/9)+'px'};fitV();setTimeout(fitV,700);
  v.muted=!(soundOn);v.currentTime=0;v.loop=true;v.play().catch(()=>{v.muted=true;v.play()});
  let last=-1,raf;const tick=()=>{const t=v.currentTime||0,p=t/T.dur*100;ph.style.left=p+'%';ph2.style.left=`calc(var(--nmw) + (100% - var(--nmw)) * ${p/100})`;
    R.scrollTop=(t/T.dur)*(R.scrollHeight-R.clientHeight);
    const k=Math.floor(t*4);if(k!==last){last=k;const act=T.L.filter(l=>l[5]&&l[3]<=t&&l[4]>t&&((l[2]==='video'||l[2]==='still'||l[2]==='comp')&&!/^\(/.test(l[1])||(l[2]==='audio'&&/^VO /.test(l[1])))).slice(0,8);
      now.innerHTML=act.map(l=>`<li><i style="background:${LABC[l[6]]}"></i>${esc(l[1]).slice(0,70)}</li>`).join('');
      rows.forEach((r,i)=>{const l=T.L[i];r.classList.toggle('live',!!(l[5]&&l[3]<=t&&l[4]>t))})}
    raf=requestAnimationFrame(tick)};tick();L.push({kill:()=>{cancelAnimationFrame(raf);v.pause()}})}
/* Claude + Gemini: two lines that braid into one answer */
function synergy(s,tl,L){const T=s.querySelector('.tile.syn'),pc=T.querySelector('.pc'),pg=T.querySelector('.pg'),prob=T.querySelector('.prob'),sc=T.querySelector('.say.c'),sg=T.querySelector('.say.g'),res=T.querySelector('.res'),ol=T.querySelector('.dec ol');ol.innerHTML='';
  const braid=(t,amp)=>{let a='M0,200',b='M0,200';for(let x=0;x<=1000;x+=20){const k=Math.sin(Math.PI*x/1000);const y=amp*k*Math.sin(x/38+t);a+=` L${x},${200+y}`;b+=` L${x},${200-y}`}pc.setAttribute('d',a);pg.setAttribute('d',b)};
  const st={t:0,amp:120};const tick=()=>{st.t+=.06;braid(st.t,st.amp)};gsap.ticker.add(tick);L.push({kill:()=>gsap.ticker.remove(tick)});
  tl.from(T.querySelectorAll('.orb'),{scale:0,opacity:0,duration:.8,stagger:.2,ease:'back.out(2)'},.3);
  let at=1.2;SYN.forEach((q,i)=>{
    tl.add(()=>{prob.textContent=q.p;sc.textContent=q.c;sg.textContent=q.g;res.textContent=q.r},at)
      .fromTo(prob,{opacity:0,y:-20},{opacity:1,y:0,duration:.5},at)
      .to(st,{amp:150,duration:.6},at)
      .fromTo(sc,{opacity:0,x:-60},{opacity:1,x:0,duration:.6,ease:'power3.out'},at+.6)
      .fromTo(sg,{opacity:0,x:60},{opacity:1,x:0,duration:.6,ease:'power3.out'},at+1.6)
      .to(st,{amp:4,duration:1.1,ease:'power2.inOut'},at+2.4)
      .fromTo(res,{opacity:0,scale:.6},{opacity:1,scale:1,duration:.6,ease:'back.out(2.5)'},at+3.2)
      .add(()=>{const li=document.createElement('li');li.textContent=q.r;ol.appendChild(li);gsap.from(li,{opacity:0,x:40,duration:.5,ease:'power3.out'})},at+4.2)
      .to([prob,sc,sg,res],{opacity:0,duration:.4},at+4.6);
    at+=5.0});
  tl.to(st,{amp:30,duration:1},at).from(T.querySelector('.stat'),{opacity:0,y:20,duration:.6},at)}
const wipe=document.getElementById('wipe').firstElementChild;
function go(n){
  if(busy||n<0||n>=scenes.length||n===cur)return;busy=true;
  const prev=scenes[cur],next=scenes[n];
  const swap=()=>{if(prev){prev.classList.remove('on');gsap.set(prev,{opacity:0});killLoops(prev);prev.querySelectorAll('video').forEach(v=>v.pause());if(prev.dataset.kind==='finale')gsap.to(music,{volume:0,duration:1,onComplete:()=>music.pause()})}
    next.classList.add('on');gsap.set(next,{opacity:1});enter(next)};
  if(prev){gsap.timeline({onComplete:()=>busy=false}).fromTo(wipe,{scale:0,rotate:-30},{scale:3.2,rotate:0,duration:.55,ease:'expo.in'}).add(swap).to(wipe,{scale:0,rotate:30,duration:.6,ease:'expo.out'})}
  else{swap();busy=false}
  cur=n;[...nav.children].forEach((d,i)=>d.classList.toggle('on',i===n));
  document.getElementById('sname').textContent=next.dataset.title||(next.dataset.id?CHARS.find(c=>c.id===next.dataset.id).name:'');
}
addEventListener('keydown',e=>{if(document.getElementById('toc')&&document.getElementById('toc').classList.contains('on'))return;if(['ArrowRight','ArrowDown',' ','PageDown'].includes(e.key)){e.preventDefault();go(cur+1)}if(['ArrowLeft','ArrowUp','PageUp'].includes(e.key)){e.preventDefault();go(cur-1)}});
const canScroll=(el,dy)=>{for(;el&&el!==document.body;el=el.parentElement){const cs=getComputedStyle(el);if(/(auto|scroll)/.test(cs.overflowY)&&el.scrollHeight>el.clientHeight+2){if(dy>0?el.scrollTop+el.clientHeight<el.scrollHeight-1:el.scrollTop>0)return el}}return null};
const codeDone=el=>{if(!el||el._u)return;el._u=1;if(el._tw){el._tw.kill();el.innerHTML=decodeURIComponent(el.dataset.type)}};
addEventListener('wheel',e=>{const c=e.target.closest&&e.target.closest('.code');if(c){codeDone(c)}},{passive:true,capture:true});
addEventListener('pointerdown',e=>{const c=e.target.closest&&e.target.closest('.code');if(c)codeDone(c)},{capture:true});
let wl=0;addEventListener('wheel',e=>{if(document.getElementById('toc')&&document.getElementById('toc').classList.contains('on'))return;if(e.target.closest&&canScroll(e.target,e.deltaY)){wl=Date.now();return}if(e.target.closest&&e.target.closest('.code,.pcode'))return;const t=Date.now();if(t-wl<1100)return;wl=t;go(cur+(e.deltaY>0?1:-1))},{passive:true});
document.getElementById('next').onclick=()=>go(cur+1);document.getElementById('prev').onclick=()=>go(cur-1);
document.querySelector('.go').onclick=()=>{if(!soundOn)sb.click();go(1)};
const h=/[?&]dev/.test(location.search)&&location.hash.match(/\d+/);go(h?+h[0]:0); /* v3: the talk always opens on the curtain; #N only with ?dev */

function bStory(s,L){const t=s.querySelector('.bst');if(!t)return;let i=0,tm;const ov=t.querySelector('.ov'),cv=t.querySelector('.cv'),fv=t.querySelector('.fv'),bs=[...t.querySelectorAll('.bchips button')];
 BOV.forEach((o,k)=>{[`${DD}blk/ov_${o}.jpg`,`${DD}blk/cam_0${k+1}.jpg`,`${DD}blk/fin_0${k+1}.jpg`].forEach(u=>{const im=new Image();im.src=u})});
 const show=k=>{i=k;const b=BSTORY[k];[ov,cv,fv].forEach(e=>e.style.opacity=0);setTimeout(()=>{ov.src=`${DD}blk/ov_${BOV[k]}.jpg`;cv.src=`${DD}blk/cam_0${k+1}.jpg`;fv.src=`${DD}blk/fin_0${k+1}.jpg`;[ov,cv,fv].forEach(e=>e.style.opacity=1)},180);
  t.querySelector('.tc').textContent=b[0];t.querySelector('.tt').textContent=b[1];t.querySelector('.tx').textContent=b[2];t.querySelector('.lens').textContent=b[3];bs.forEach((x,n)=>x.classList.toggle('on',n===k))};
 const auto=()=>{clearInterval(tm);tm=setInterval(()=>show((i+1)%BSTORY.length),5200)};
 bs.forEach((x,n)=>x.onclick=e=>{e.stopPropagation();show(n);auto()});show(0);auto();L.push({kill:()=>clearInterval(tm)})}

function pBuild(s,L){const t=s.querySelector('.pbuild');if(!t)return;const code=t.querySelector('.pcode'),v=t.querySelector('.pvid video'),tk=t.querySelector('.ptake'),nt=t.querySelector('.pnote'),bs=[...t.querySelectorAll('.psteps button[data-i]')];let i=0;
 code.innerHTML=PB.map((b,k)=>`<div class="pb" data-k="${k}"><span class="hl">${b.k}</span>\n${b.t}</div>`).join('');const blocks=[...code.querySelectorAll('.pb')];
 const show=k=>{i=k;blocks.forEach((b,n)=>{b.classList.toggle('in',n<=k);b.classList.toggle('cur',n===k)});
  gsap.fromTo(blocks[k],{opacity:0,y:14},{opacity:1,y:0,duration:.45,ease:'power3.out'});
  const cur=blocks[k];code.scrollTo({top:Math.max(0,cur.offsetTop-code.clientHeight+cur.offsetHeight+80),behavior:'smooth'});
  v.src=`${DD}pb/take_${k+1}.mp4`;v.poster=`${DD}pb/take_${k+1}.jpg`;v.muted=!(soundOn&&s.dataset.sound);v.play().catch(()=>{});
  tk.textContent=PB[k].take;nt.className='pnote '+(PB[k].ok?'good':'bad');nt.innerHTML=PB[k].ok?`<b>✓</b> ${PB[k].ok}`:`<b>Still wrong</b> ${PB[k].bad}`;
  bs.forEach((x,n)=>x.classList.toggle('on',n<=k))};
 bs.forEach((x,n)=>x.onclick=e=>{e.stopPropagation();show(n)});t.querySelector('.pnext').onclick=e=>{e.stopPropagation();show((i+1)%PB.length)};
 show(0);L.push({kill:()=>v.pause()})}

function evoRun(s,kind){const tiles=[...s.querySelectorAll('.tile.evo')],cb=s.querySelector('.evc b'),cs=s.querySelector('.evc small');if(!tiles.length)return{kill(){}};
 const rounds=kind==='gevo'?['1','2','3','4','F']:VEVO.ids;
 const pick=(t,r)=>{if(kind==='vevo')return r;if(r==='F')return 'F';const nums=[...t.querySelectorAll('img')].map(i=>i.dataset.r).filter(x=>x!=='F');return nums.includes(r)?r:nums[nums.length-1]};
 const lab=(t,r)=>{if(kind==='vevo')return;const g=GEVO[+t.dataset.i],l=t.querySelector('.lab');if(r==='F'){l.innerHTML=`<b>${g[0]}</b> · ${g[2]} · aired`;l.className='lab ok'}else{const k=+pick(t,r)-1;l.innerHTML=`<b>${g[1][k][0]}</b> · ${g[1][k][1]}`;l.className='lab bad'}};
 const set=(t,r)=>{const p=pick(t,r);t.querySelectorAll('img').forEach(im=>im.style.opacity=im.dataset.r===p?1:0);lab(t,r)};
 const counter=r=>{const c=s.querySelector('.evc');if(kind==='gevo'){cb.textContent=r==='F'?'AIRED':'TAKE '+r;cs.textContent=r==='F'?'one take per shot made it':(r==='1'?'first try, every shot':'thrown away')}else{cb.textContent=r.replace('v0','V').replace('v','V');cs.textContent=VEVO.note[r]||''}c.classList.toggle('ok',r==='F'||r==='v82');c.classList.toggle('rej',r==='v79');gsap.fromTo(cb,{scale:1.4},{scale:1,duration:.45,ease:'back.out(3)'})};
 const play=()=>{const tl=gsap.timeline();tiles.forEach(t=>{gsap.set(t,{rotateY:0});set(t,rounds[0])});counter(rounds[0]);const dt=kind==='gevo'?1.8:1.05;
  rounds.slice(1).forEach((r,k)=>{const at=1.4+k*dt;tiles.forEach((t,i)=>{const T=at+i*.035;
    if(kind==='gevo'&&pick(t,r)===pick(t,rounds[k])){tl.add(()=>lab(t,r),T);return}
    tl.to(t,{rotateY:90,duration:.13,ease:'power2.in'},T).add(()=>set(t,r),T+.13).to(t,{rotateY:0,duration:.15,ease:'power2.out'},T+.13)});tl.add(()=>counter(r),at+.25)});return tl};
 let cur=play();s.querySelector('.evc').onclick=e=>{e.stopPropagation();cur.kill();cur=play()};return{kill(){cur.kill()}}}

function fLoupe(s,d,el){let L=s.querySelector('.floupe');const host=s.querySelector('.tile.formats');if(!L){L=document.createElement('div');L.className='floupe';L.innerHTML='<div class="lp"><img alt=""><div class="mini"><i class="ms"></i><i class="me"></i></div></div><div class="li"></div>';host.appendChild(L)}
 if(!d){L.classList.remove('on');return}
 const g=(a,b)=>b?g(b,a%b):a,k=g(d.w,d.h),rat=`${d.w/k}:${d.h/k}`.replace('1920:1080','16:9').replace('1080:1920','9:16');const r=d.w/d.h;
 const H=host.clientHeight*.62,W=host.clientWidth*.42;let w=W,h=W/r;if(h>H){h=H;w=H*r}
 const lp=L.querySelector('.lp');lp.style.width=w+'px';lp.style.height=h+'px';L.querySelector('img').src=d.img;
 const mw=110,mh=62,sc=Math.min(mw/3840,mh/2160),me=L.querySelector('.me');me.style.width=Math.max(2,d.w*sc)+'px';me.style.height=Math.max(2,d.h*sc)+'px';
 L.querySelector('.li').innerHTML=`<b>${d.w} × ${d.h}</b><span>${rat} · ${d.cat.replace('_',' ')}</span><small>${d.name}</small><em>size vs the 4K master</em>`;
 const hr=host.getBoundingClientRect(),er=el.getBoundingClientRect();const cx=er.left+er.width/2-hr.left;if(cx<hr.width/2){L.style.left='';L.style.right='2%'}else{L.style.right='';L.style.left='2%'}L.classList.add('on')}
