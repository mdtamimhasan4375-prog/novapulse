"use strict";
/* DJ NovaPulse — Dhaka. All accounts, orders and tickets live in this browser (localStorage).
   Audio is synthesised live with WebAudio: original loops, no audio files. */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const store={get(k,d){try{const v=localStorage.getItem("np_"+k);return v?JSON.parse(v):d}catch(e){return d}},
set(k,v){try{localStorage.setItem("np_"+k,JSON.stringify(v))}catch(e){}}};
const taka=n=>"৳"+Math.round(n).toLocaleString("en-IN");
const num=n=>n>=1e6?(n/1e6).toFixed(1).replace(/\.0$/,"")+"M":n>=1e3?(n/1e3).toFixed(1).replace(/\.0$/,"")+"K":String(n);
const uid=p=>p+"-"+Math.random().toString(36).slice(2,8).toUpperCase();
const fmtDur=s=>{s=Math.round(s);const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;
return h?h+":"+String(m).padStart(2,"0")+":"+String(x).padStart(2,"0"):m+":"+String(x).padStart(2,"0")};
const fmtDate=d=>new Date(d+"T20:00:00").toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric"});
function toast(msg){let t=$(".toast");if(!t){t=document.createElement("div");t.className="toast";document.body.appendChild(t)}
t.textContent=msg;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("show"),3600)}
const emailOk=e=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);

/* ---------------- catalogue ---------------- */
const TRACKS=[
{id:"buriganga-nights",title:"Buriganga Nights",type:"Single",genre:"Bangla Fusion House",bpm:124,key:"F# minor",root:42,dur:214,plays:2840000,price:149,date:"2026-11-20",img:"images/nova-sky.jpg",feat:"feat. Riya Sen",credits:"Written & produced by NovaPulse · Vocals Riya Sen · Dotara Arif Chowdhury · Mixed at Pulse Room, Dhaka",desc:"The signature record: a late-night boat ride down the Buriganga turned into a rolling house groove, dotara lines weaving through a deep bassline and Riya Sen's haunting hook."},
{id:"rickshaw-rave",title:"Rickshaw Rave",type:"Single",genre:"Festival Big Room",bpm:130,key:"G minor",root:43,dur:187,plays:1920000,price:149,date:"2026-09-12",img:"images/club-purple.jpg",feat:"",credits:"Written & produced by NovaPulse · Mastered by Tanvir Audio Lab",desc:"Bell recordings, street-market chatter and a drop built for open-air stages. The track that closed every festival set this year."},
{id:"monsoon-pulse",title:"Monsoon Pulse",type:"EP",genre:"Melodic Techno",bpm:122,key:"A minor",root:45,dur:246,plays:1410000,price:299,date:"2026-07-03",img:"images/abstract-pulse.jpg",feat:"4-track EP",credits:"Written & produced by NovaPulse · Strings Dhaka Session Players",desc:"Rain on tin roofs, distant thunder and a slow-burning melodic line. Title track of the four-track Monsoon Pulse EP."},
{id:"padma-sunset",title:"Padma Sunset",type:"Single",genre:"Deep House",bpm:118,key:"C major",root:48,dur:228,plays:980000,price:129,date:"2026-05-16",img:"images/crowd-orange.jpg",feat:"feat. The River Quartet",credits:"Written by NovaPulse & The River Quartet · Produced by NovaPulse",desc:"Golden-hour deep house recorded after a sunset ferry crossing, with live strings over a warm, unhurried groove."},
{id:"dhaka-drift",title:"Dhaka Drift",type:"Single",genre:"Melodic Techno",bpm:126,key:"D minor",root:50,dur:201,plays:1650000,price:149,date:"2026-03-07",img:"images/tent-blue.jpg",feat:"",credits:"Written & produced by NovaPulse",desc:"Neon flyovers at 2 AM: a driving bassline, glassy arpeggios and the city hum recorded on a rooftop in Banani."},
{id:"baul-bassline",title:"Baul Bassline",type:"Single",genre:"Bangla Fusion House",bpm:123,key:"E minor",root:40,dur:219,plays:2210000,price:149,date:"2026-01-23",img:"images/guitar-purple.jpg",feat:"feat. Fakir Lalon Project",credits:"Written by NovaPulse · Ektara & vocal Fakir Lalon Project · Produced by NovaPulse",desc:"A baul melody carried on ektara, answered by a festival-sized bassline. Respectful, joyful and impossible to stand still to."},
{id:"neon-nodi",title:"Neon Nodi",type:"Remix",genre:"Progressive House",bpm:125,key:"B minor",root:47,dur:232,plays:760000,price:129,date:"2025-11-14",img:"images/arena-pink.jpg",feat:"NovaPulse Remix",credits:"Original by Shanto Waves · Remix & additional production NovaPulse",desc:"Shanto Waves' riverside ballad rebuilt for the main stage — the vocal floats, the drop lands like a wave."},
{id:"cha-bagan",title:"Cha Bagan",type:"Single",genre:"Deep House",bpm:116,key:"F major",root:41,dur:241,plays:640000,price:129,date:"2025-09-05",img:"images/piano-keys.jpg",feat:"feat. Mitali Das",credits:"Written & produced by NovaPulse · Piano Mitali Das",desc:"Tea-garden mornings in Sreemangal: soft piano, birdsong textures and a groove that breathes."},
{id:"midnight-metro",title:"Midnight Metro",type:"EP",genre:"Melodic Techno",bpm:127,key:"C# minor",root:49,dur:208,plays:1120000,price:299,date:"2025-06-20",img:"images/decks-close.jpg",feat:"3-track EP",credits:"Written & produced by NovaPulse",desc:"The last train home, imagined as techno. Title track of the three-track Midnight Metro EP."},
{id:"sari-sparkle",title:"Sari Sparkle",type:"Single",genre:"Bangla Fusion House",bpm:121,key:"A major",root:45,dur:196,plays:1330000,price:149,date:"2025-04-11",img:"images/toast.jpg",feat:"feat. Riya Sen",credits:"Written & produced by NovaPulse · Vocals Riya Sen",desc:"Written for wedding season and adopted by every sangeet since — dholak rolls, glittering synths, pure celebration."},
{id:"cox-bazar-dawn",title:"Cox's Bazar Dawn",type:"Single",genre:"Progressive House",bpm:120,key:"G major",root:43,dur:254,plays:890000,price:129,date:"2025-02-08",img:"images/festival-fireworks.jpg",feat:"",credits:"Written & produced by NovaPulse · Field recordings Cox's Bazar",desc:"Waves, gulls and a sunrise arpeggio, recorded on the world's longest sea beach and finished in the studio."},
{id:"load-shedding-love",title:"Load-Shedding Love",type:"Single",genre:"Bangla Fusion House",bpm:119,key:"D major",root:50,dur:203,plays:1740000,price:149,date:"2024-12-13",img:"images/cassette.jpg",feat:"feat. Arif Chowdhury",credits:"Written by NovaPulse & Arif Chowdhury · Produced by NovaPulse",desc:"Candles, a harmonium and two voices in the dark — the love song Dhaka sang back all winter."},
{id:"sylhet-rain-rave",title:"Sylhet Rain Rave",type:"Remix",genre:"Festival Big Room",bpm:132,key:"E minor",root:40,dur:178,plays:590000,price:129,date:"2024-10-04",img:"images/crowd-red.jpg",feat:"NovaPulse Remix",credits:"Original by Hill District · Remix & additional production NovaPulse",desc:"Hill District's folk stomp, supercharged: bigger drums, brighter synths, same muddy-boots energy."},
{id:"old-dhaka-groove",title:"Old Dhaka Groove",type:"Single",genre:"Deep House",bpm:115,key:"Bb major",root:46,dur:236,plays:720000,price:129,date:"2024-08-16",img:"images/mixer-faders.jpg",feat:"",credits:"Written & produced by NovaPulse",desc:"Rickshaw bells, spice-market rhythm and a bassline that walks like it owns Chawkbazar."},
{id:"jamuna-jump",title:"Jamuna Jump",type:"Single",genre:"Festival Big Room",bpm:128,key:"F minor",root:41,dur:184,plays:1050000,price:149,date:"2024-05-24",img:"images/festival-lasers.jpg",feat:"",credits:"Written & produced by NovaPulse",desc:"A hands-up festival weapon with a folk-flute riff that crowds chant back unprompted."},
{id:"first-light-ep",title:"First Light",type:"EP",genre:"Melodic Techno",bpm:121,key:"A minor",root:45,dur:262,plays:480000,price:249,date:"2024-02-02",img:"images/studio-mic.jpg",feat:"5-track EP",credits:"Written & produced by NovaPulse",desc:"The debut EP, written in a Mirpur bedroom studio — where the NovaPulse sound first took shape."}];
const MIXES=[
{id:"mix-nye",title:"New Year's Eve Rooftop Set",event:"Skyline Rooftop, Gulshan",city:"Dhaka",date:"2026-12-31",dur:5400,bpm:126,root:42,plays:412000,img:"images/festival-fireworks.jpg",tracks:34,desc:"Ninety minutes across midnight: Bangla fusion openers, a melodic techno middle and the Buriganga Nights finale under fireworks."},
{id:"mix-poush",title:"Poush Mela Main Stage",event:"Poush Mela, Suhrawardy Udyan",city:"Dhaka",date:"2026-12-18",dur:4500,bpm:128,root:43,plays:286000,img:"images/festival-stage.jpg",tracks:28,desc:"The full main-stage set — folk fusion, festival drops and a 20,000-voice singalong."},
{id:"mix-club",title:"Club Pulse Residency — Vol. 12",event:"Club Pulse, Banani",city:"Dhaka",date:"2026-11-28",dur:6300,bpm:124,root:45,plays:198000,img:"images/club-purple.jpg",tracks:41,desc:"The monthly residency at its peak: deep, rolling and built for a small room that never sits down."},
{id:"mix-beach",title:"Beach Sunrise Session",event:"Laboni Beach, Cox's Bazar",city:"Cox's Bazar",date:"2026-10-10",dur:4800,bpm:120,root:48,plays:164000,img:"images/crowd-orange.jpg",tracks:26,desc:"Progressive house as the sun came up over the Bay of Bengal. Recorded live, waves and all."},
{id:"mix-wedding",title:"Sangeet Special — Live",event:"Private celebration, Uttara",city:"Dhaka",date:"2026-09-19",dur:3600,bpm:121,root:45,plays:142000,img:"images/toast.jpg",tracks:30,desc:"How a NovaPulse wedding night actually flows: family favourites first, dancefloor anthems after."},
{id:"mix-warehouse",title:"Warehouse Sessions 04",event:"Tejgaon Warehouse",city:"Dhaka",date:"2026-08-22",dur:5700,bpm:127,root:50,plays:121000,img:"images/tent-blue.jpg",tracks:36,desc:"The underground side: stripped-back melodic techno in a raw industrial space."},
{id:"mix-dubai",title:"Dubai Marina Guest Set",event:"Marina Beach Club",city:"Dubai",date:"2026-07-11",dur:4200,bpm:125,root:47,plays:98000,img:"images/arena-pink.jpg",tracks:27,desc:"First international headline set — Bangla fusion introduced to a Marina crowd."},
{id:"mix-studio",title:"Pulse Room Studio Mix",event:"Recorded at Pulse Room",city:"Dhaka",date:"2026-06-05",dur:3900,bpm:122,root:40,plays:87000,img:"images/studio-room.jpg",tracks:24,desc:"Unreleased edits and works in progress, straight from the studio desk."}];
const GIGS=[
{id:"g-dhaka-nye",date:"2027-01-15",city:"Dhaka",venue:"Club Pulse, Banani",type:"Club",title:"Residency Night Vol. 13",price:1500,cap:600,left:84,img:"images/club-purple.jpg",note:"Monthly residency · 10 PM – 3 AM · 18+"},
{id:"g-ctg",date:"2027-01-23",city:"Chattogram",venue:"Radisson Blu Bay View Lawns",type:"Open Air",title:"Port City Open Air",price:2000,cap:3000,left:1120,img:"images/festival-lasers.jpg",note:"Open-air headline set · Gates 5 PM"},
{id:"g-sylhet",date:"2027-02-06",city:"Sylhet",venue:"Sylhet District Stadium Ground",type:"Festival",title:"Tea Valley Music Fest",price:1200,cap:5000,left:2340,img:"images/crowd-amber.jpg",note:"Festival main stage · 8 PM set"},
{id:"g-kolkata",date:"2027-02-14",city:"Kolkata",venue:"Eco Park Amphitheatre",type:"Festival",title:"Valentine's Riverside Fest",price:2500,cap:4000,left:640,img:"images/festival-fireworks.jpg",note:"International date · Sunset set"},
{id:"g-dhaka-wed",date:"2027-02-20",city:"Dhaka",venue:"International Convention City Bashundhara",type:"Wedding Showcase",title:"Wedding Season Showcase",price:1000,cap:800,left:210,img:"images/wedding-table.jpg",note:"Live showcase for couples & planners · 6 PM"},
{id:"g-khulna",date:"2027-03-05",city:"Khulna",venue:"Khulna Club Grounds",type:"Open Air",title:"Sundarban Sound Night",price:1000,cap:2500,left:1480,img:"images/crowd-blue.jpg",note:"Open-air set · Gates 4 PM"},
{id:"g-dhaka-corp",date:"2027-03-12",city:"Dhaka",venue:"Pan Pacific Sonargaon Ballroom",type:"Corporate",title:"Tech Leaders Gala — Afterparty",price:3500,cap:500,left:0,img:"images/club-tables.jpg",note:"Corporate gala afterparty · Invite & ticketed guests"},
{id:"g-cox",date:"2027-03-26",city:"Cox's Bazar",venue:"Laboni Beach Stage",type:"Festival",title:"Independence Day Beach Fest",price:1800,cap:6000,left:3210,img:"images/festival-stage.jpg",note:"Beach main stage · Headline 9 PM"},
{id:"g-rajshahi",date:"2027-04-09",city:"Rajshahi",venue:"Rajshahi University Ground",type:"Festival",title:"Padma Riverside Fest",price:800,cap:4500,left:2890,img:"images/crowd-orange.jpg",note:"Student festival · 7:30 PM set"},
{id:"g-dubai",date:"2027-04-17",city:"Dubai",venue:"Marina Beach Club",type:"Club",title:"Marina Guest Night",price:4500,cap:900,left:320,img:"images/arena-pink.jpg",note:"International club date · 11 PM – 3 AM"},
{id:"g-dhaka-boishakh",date:"2027-04-14",city:"Dhaka",venue:"Suhrawardy Udyan",type:"Festival",title:"Pohela Boishakh Mega Concert",price:600,cap:15000,left:8420,img:"images/crowd-red.jpg",note:"New Year celebration · Closing set 10 PM"},
{id:"g-kl",date:"2027-05-08",city:"Kuala Lumpur",venue:"Zepp Kuala Lumpur",type:"Club",title:"Pulse Asia Tour — KL",price:3800,cap:1200,left:540,img:"images/tent-blue.jpg",note:"Asia tour date · Doors 8 PM"},
{id:"g-barishal",date:"2027-05-21",city:"Barishal",venue:"Barishal Stadium Ground",type:"Open Air",title:"River City Open Air",price:900,cap:2800,left:1760,img:"images/crowd-amber.jpg",note:"Open-air headline · Gates 5 PM"},
{id:"g-london",date:"2027-06-05",city:"London",venue:"Electric Brixton",type:"Club",title:"Pulse World Tour — London",price:6500,cap:1500,left:410,img:"images/festival-lasers.jpg",note:"World tour date · 10 PM – 4 AM"}];
const PAST=[
{date:"2026-12-31",city:"Dhaka",venue:"Skyline Rooftop, Gulshan",title:"New Year's Eve Rooftop",crowd:"2,400"},
{date:"2026-12-18",city:"Dhaka",venue:"Suhrawardy Udyan",title:"Poush Mela Main Stage",crowd:"20,000+"},
{date:"2026-11-28",city:"Dhaka",venue:"Club Pulse, Banani",title:"Residency Vol. 12",crowd:"600 (sold out)"},
{date:"2026-10-10",city:"Cox's Bazar",venue:"Laboni Beach",title:"Beach Sunrise Session",crowd:"3,800"},
{date:"2026-08-22",city:"Dhaka",venue:"Tejgaon Warehouse",title:"Warehouse Sessions 04",crowd:"1,100"},
{date:"2026-07-11",city:"Dubai",venue:"Marina Beach Club",title:"Dubai Marina Guest Set",crowd:"900 (sold out)"}];
const MERCH=[
{id:"m-tee-pulse",name:"Pulse Wave Tee",cat:"Apparel",price:950,old:1250,img:"images/tee-man.jpg",sizes:["S","M","L","XL","XXL"],stock:64,rating:4.9,desc:"Heavyweight 220 GSM cotton with the waveform chest print. Pre-shrunk, side-seamed."},
{id:"m-tee-nova",name:"Nova Sky Back-Print Tee",cat:"Apparel",price:1050,old:0,img:"images/tee-back.jpg",sizes:["S","M","L","XL"],stock:48,rating:4.8,desc:"Milky Way back print over a clean front. The tour tee from the Pulse Asia run."},
{id:"m-hoodie",name:"Midnight Metro Hoodie",cat:"Apparel",price:2450,old:2950,img:"images/hoodie.jpg",sizes:["M","L","XL","XXL"],stock:37,rating:5.0,desc:"Brushed fleece, double-lined hood, kangaroo pocket. Built for winter festival nights."},
{id:"m-jacket",name:"Denim Tour Jacket",cat:"Apparel",price:3850,old:0,img:"images/jacket.jpg",sizes:["M","L","XL"],stock:19,rating:4.9,desc:"Washed denim with embroidered pulse-line back yoke. Limited tour run."},
{id:"m-vinyl",name:"Buriganga Nights — 12\" Vinyl",cat:"Vinyl & Media",price:3200,old:0,img:"images/vinyl-disc.jpg",sizes:["12 inch"],stock:120,rating:5.0,desc:"180g pressing with the original, club mix and dotara-only version. Gatefold sleeve."},
{id:"m-cassette",name:"Monsoon Pulse Cassette",cat:"Vinyl & Media",price:750,old:950,img:"images/cassette.jpg",sizes:["Cassette"],stock:85,rating:4.7,desc:"Chrome tape with the full EP on both sides and a fold-out lyric card."},
{id:"m-headphones",name:"Pulse Monitor Headphones",cat:"Accessories",price:6900,old:8500,img:"images/headphones-black.jpg",sizes:["Black"],stock:26,rating:4.9,desc:"Closed-back studio tuning, coiled cable, folding cups — the model used on stage."},
{id:"m-headphones-w",name:"Pulse Monitor Headphones — White",cat:"Accessories",price:6900,old:0,img:"images/headphones-white.jpg",sizes:["White"],stock:14,rating:4.8,desc:"The same stage tuning in a clean white finish."},
{id:"m-bag",name:"Leather Record Bag",cat:"Accessories",price:5450,old:0,img:"images/record-bag.jpg",sizes:["One size"],stock:11,rating:4.9,desc:"Full-grain leather, holds 30 records plus headphones. Brass hardware, padded strap."},
{id:"m-poster",name:"Poush Mela Poster A2",cat:"Prints",price:650,old:850,img:"images/festival-stage.jpg",sizes:["A2","A3"],stock:200,rating:4.8,desc:"Matte art print of the main-stage moment, numbered run of 500."},
{id:"m-poster2",name:"Nova Sky Art Print",cat:"Prints",price:850,old:0,img:"images/nova-sky.jpg",sizes:["A2","A3","A4"],stock:160,rating:4.9,desc:"The Buriganga Nights cover art as a gallery-grade print."},
{id:"m-rail",name:"Tour Wardrobe Bundle",cat:"Apparel",price:4990,old:6400,img:"images/clothes-rail.jpg",sizes:["M","L","XL"],stock:22,rating:4.9,desc:"Tee, hoodie and tote from the current tour wardrobe in one bundle."}];
const PACKAGES=[
{name:"Club Night",price:85000,unit:"per night",img:"images/club-purple.jpg",hot:false,feats:["Up to 4 hours of DJ sets","Club-ready Bangla fusion & house","Own controller + backup laptop","Soundcheck & lighting sync","Promo support on socials"]},
{name:"Wedding & Sangeet",price:120000,unit:"per event",img:"images/wedding-couple.jpg",hot:true,feats:["Up to 5 hours across the evening","Family favourites + dancefloor set","MC coordination & first-dance edit","Pre-event music planning call","Backup rig included"]},
{name:"Corporate Night",price:150000,unit:"per event",img:"images/club-tables.jpg",hot:false,feats:["Up to 4 hours, brand-safe setlist","Walk-in, awards & afterparty music","Sponsor sting & logo moments","Professional MC available","Invoice & contract provided"]},
{name:"Festival Headline",price:350000,unit:"per show",img:"images/festival-stage.jpg",hot:false,feats:["60–90 minute headline set","Full production rider & visuals","Rehearsal with production team","Press & meet-and-greet time","Touring crew of two included"]}];
const ADDONS=[["LED wall & visuals",45000],["CO2 jets (pair)",25000],["Extra line-array sound",35000],
["Intelligent lighting rig",30000],["Professional MC",15000],["Live percussionist",20000]];
const TIERS=[
{name:"Free",price:0,tag:"Start here",feats:["New release alerts","Monthly studio mix","City gig announcements","Community playlist access"]},
{name:"Pulse",price:499,tag:"Most popular",feats:["48-hour early ticket access","Members-only mixes & edits","10% off merch, always","Birthday shout-out on the residency stream","Exclusive fan-club presale codes"]},
{name:"VIP",price:1499,tag:"All access",feats:["Everything in Pulse","Guest-list spot at one club night / month","Meet & greet at headline shows","Signed vinyl on each release","First access to wedding-date releases"]}];
const QUOTES=[
{q:"NovaPulse has done what a generation of DJs promised: made Bangla folk feel like the future of the dancefloor.",s:"Dhaka Beats Magazine"},
{q:"A headline set with the precision of techno and the heart of a village fair. Utterly joyful.",s:"The Daily Rhythm"},
{q:"The Buriganga Nights drop is already a national anthem for anyone under thirty.",s:"Pulse Asia Review"},
{q:"Booked for our sangeet, talked about at every family event since. Worth every taka.",s:"Farhana & Imran, Uttara"}];
const GALLERY=[
["images/hero-dj.jpg","Live","Closing the Poush Mela main stage"],
["images/club-purple.jpg","Crowd","Club Pulse residency floor"],
["images/decks-hands.jpg","Live","Hands on the mixer, Banani"],
["images/festival-lasers.jpg","Live","Port City lasers"],
["images/studio-room.jpg","Studio","Pulse Room, Dhaka"],
["images/crowd-red.jpg","Crowd","Boishakh crowd in red haze"],
["images/decks-close.jpg","Studio","The touring controller"],
["images/festival-fireworks.jpg","Live","Midnight fireworks, rooftop set"],
["images/crowd-amber.jpg","Crowd","Sylhet hands in amber light"],
["images/pad-controller.jpg","Studio","Writing Monsoon Pulse"],
["images/arena-pink.jpg","Live","Dubai Marina guest night"],
["images/crowd-blue.jpg","Crowd","Warehouse Sessions blue hour"],
["images/toast.jpg","Backstage","Sangeet toast before the set"],
["images/tent-blue.jpg","Live","Festival tent, blue stage"],
["images/mixer-faders.jpg","Studio","Mixing Buriganga Nights"],
["images/bar.jpg","Backstage","Club bar before doors"],
["images/crowd-orange.jpg","Crowd","Cox's Bazar sunrise crowd"],
["images/headphones-black.jpg","Studio","Stage monitors, ready"]];
const FAQS=[
["How do I book DJ NovaPulse for my event?","Use the booking page: pick a package or run the fee estimator, then send the inquiry form with your date, venue and guest count. The booking team replies within two working days with availability and a contract. A 30% advance confirms the date."],
["Which cities do you travel to?","Everywhere in Bangladesh, plus regular international dates in Kolkata, Dubai, Kuala Lumpur and London. Travel and accommodation for outside-Dhaka events are added at cost in the estimator."],
["Can we choose the music for our wedding?","Yes. Every wedding booking includes a planning call and a shared playlist: your must-plays, family favourites and do-not-plays are built into the night, with the dancefloor set shaped live around the room."],
["How do tickets work?","Buy on the tour page, pay by bKash, Nagad or card, and your tickets appear instantly in your dashboard with a reference code. Show the code at the gate with the name on the order."],
["What is the promo code for?","NOVA10 takes 10% off merch, track downloads and tickets at checkout. Fan-club Pulse and VIP members get their own rotating codes as well."],
["Can I get a refund if a show is cancelled?","Yes — cancelled shows are refunded in full to the original payment method within seven working days. Postponed shows keep your ticket valid for the new date, or you can request a refund."],
["Do you play requests during club nights?","Requests are welcome through the fan-club request line before the show. During the set the music is mixed live, so requests that fit the journey get woven in."],
["What equipment do you bring?","A full touring rig: controller, backup laptop, in-ear monitors and a backup drive. For weddings and corporate events a complete sound and lighting package can be added in the estimator."],
["Is the music on this site really playing?","Yes — every track and mix plays right in your browser. The audio is performed live by your device from the track's tempo and key, so it works anywhere without downloads."],
["How does the fan club work?","Free membership gets release alerts and city gig announcements. Pulse adds 48-hour early ticket access and members-only mixes. VIP adds guest-list spots and meet-and-greets. Join on the fan club page; manage it from your dashboard."]];
const trackById=id=>TRACKS.find(t=>t.id===id), mixById=id=>MIXES.find(m=>m.id===id),
gigById=id=>GIGS.find(g=>g.id===id), merchById=id=>MERCH.find(m=>m.id===id);
function seatsLeft(g){const s=store.get("seats",{});return s[g.id]!=null?s[g.id]:g.left}

/* ---------------- account (salted hash, browser only) ---------------- */
async function hashPw(pw,salt){
try{const buf=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(salt+"::"+pw));
return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,"0")).join("")}
catch(e){let h=5381;const s=salt+"::"+pw;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return "f"+h.toString(16)}}
const users=()=>store.get("users",[]);
const session=()=>store.get("session",null);
const me=()=>{const s=session();return s?users().find(u=>u.email===s)||null:null};
function saveUser(u){const us=users();const i=us.findIndex(x=>x.email===u.email);
if(i>=0)us[i]=u;else us.push(u);store.set("users",us)}
const firstName=u=>u?u.name.split(" ")[0]:"";

/* ---------------- cart ---------------- */
const cart=()=>store.get("cart",[]);
function setCart(c){store.set("cart",c);paintCartBadge()}
function addToCart(item){const c=cart();const key=item.type+"|"+item.id+"|"+(item.meta||"");
const ex=c.find(x=>x.key===key);
if(ex)ex.qty+=item.qty||1;else c.push(Object.assign({key,qty:item.qty||1},item));
setCart(c);toast("Added to cart: "+item.name)}
function paintCartBadge(){const n=cart().reduce((a,x)=>a+x.qty,0);
$$(".cartbadge").forEach(b=>{b.textContent=n;b.style.display=n?"":"none"})}

/* ---------------- audio engine: original loops, synthesised live ---------------- */
const Player={
ctx:null,master:null,queue:store.get("queue",[]),idx:store.get("qidx",0),
playing:false,elapsedBase:store.get("qelapsed",0),startCtx:0,speed:store.get("qspeed",1),
volume:store.get("qvol",0.8),timer:null,uiTimer:null,nextStepTime:0,step:0,
cur(){return this.queue[this.idx]||null},
item(q){return q?(q.kind==="mix"?mixById(q.id):trackById(q.id)):null},
dur(){const it=this.item(this.cur());return it?it.dur:0},
elapsed(){if(!this.playing)return this.elapsedBase;
return Math.min(this.dur(),this.elapsedBase+(this.ctx.currentTime-this.startCtx)*this.speed)},
ensureCtx(){if(this.ctx)return;
const AC=window.AudioContext||window.webkitAudioContext;this.ctx=new AC();
this.master=this.ctx.createGain();this.master.gain.value=this.volume*0.9;
const comp=this.ctx.createDynamicsCompressor();
this.master.connect(comp);comp.connect(this.ctx.destination)},
playQueue(list,startAt){this.queue=list;this.idx=startAt||0;this.elapsedBase=0;
this.persist();this.start();renderPlayer();toast("Now playing: "+this.item(this.cur()).title)},
enqueue(q){this.queue.push(q);this.persist();renderPlayer();
toast("Added to queue: "+this.item(q).title)},
persist(){store.set("queue",this.queue);store.set("qidx",this.idx);
store.set("qelapsed",Math.round(this.elapsed()));store.set("qspeed",this.speed);store.set("qvol",this.volume)},
start(){const it=this.item(this.cur());if(!it)return;this.ensureCtx();
if(this.ctx.state==="suspended")this.ctx.resume();
this.playing=true;this.startCtx=this.ctx.currentTime;
const stepDur=60/it.bpm/4/this.speed;
this.step=Math.floor(this.elapsedBase/stepDur);
this.nextStepTime=this.ctx.currentTime+0.06;
clearInterval(this.timer);this.timer=setInterval(()=>this.schedule(),40);
clearInterval(this.uiTimer);this.uiTimer=setInterval(()=>this.tick(),250);
this.persist();paintPlayerState()},
pause(){if(!this.playing)return;this.elapsedBase=this.elapsed();this.playing=false;
clearInterval(this.timer);clearInterval(this.uiTimer);this.persist();paintPlayerState()},
toggle(){if(!this.cur())return;this.playing?this.pause():this.start()},
go(i){if(i<0||i>=this.queue.length)return;this.idx=i;this.elapsedBase=0;
const was=this.playing;this.pause();this.elapsedBase=0;
if(was||true)this.start();renderPlayer();this.persist()},
next(){if(this.idx<this.queue.length-1)this.go(this.idx+1);
else{this.pause();this.elapsedBase=0;renderPlayer();toast("End of queue")}},
prev(){if(this.elapsed()>4){this.seek(0)}else if(this.idx>0)this.go(this.idx-1);else this.seek(0)},
seek(t){const was=this.playing;this.pause();this.elapsedBase=Math.max(0,Math.min(this.dur()-1,t));
if(was)this.start();else{paintPlayerState()}this.persist()},
setSpeed(s){const was=this.playing;const e=this.elapsed();this.pause();
this.speed=s;this.elapsedBase=e;if(was)this.start();this.persist()},
setVolume(v){this.volume=v;if(this.master)this.master.gain.value=v*0.9;this.persist()},
tick(){const e=this.elapsed();
if(e>=this.dur()-0.05){this.next();return}
const sk=$("#seek");if(sk&&document.activeElement!==sk)sk.value=e;
const tm=$("#ptime");if(tm)tm.textContent=fmtDur(e)+" / "+fmtDur(this.dur());
if(Math.round(e)%5===0)this.persist()},
schedule(){const it=this.item(this.cur());if(!it)return;
const stepDur=60/it.bpm/4/this.speed;
while(this.nextStepTime<this.ctx.currentTime+0.14){
this.playStep(it,this.step,this.nextStepTime,stepDur);
this.nextStepTime+=stepDur;this.step++}},
note(midi){return 440*Math.pow(2,(midi-69)/12)},
tone(freq,t,dur,type,gain,slideTo){const c=this.ctx,o=c.createOscillator(),g=c.createGain();
o.type=type;o.frequency.setValueAtTime(freq,t);
if(slideTo)o.frequency.exponentialRampToValueAtTime(slideTo,t+dur);
g.gain.setValueAtTime(gain,t);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
o.connect(g);g.connect(this.master);o.start(t);o.stop(t+dur+0.02)},
noise(t,dur,gain,hp){const c=this.ctx,len=Math.max(1,c.sampleRate*dur|0),
buf=c.createBuffer(1,len,c.sampleRate),d=buf.getChannelData(0);
for(let i=0;i<len;i++)d[i]=Math.random()*2-1;
const src=c.createBufferSource();src.buffer=buf;
const f=c.createBiquadFilter();f.type="highpass";f.frequency.value=hp||6000;
const g=c.createGain();g.gain.setValueAtTime(gain,t);
g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
src.connect(f);f.connect(g);g.connect(this.master);src.start(t)},
playStep(it,step,t,stepDur){
const s16=step%16,bar=Math.floor(step/16)%8,root=it.root+12;
const minor=[0,2,3,5,7,8,10,12],prog=[0,-4,3,-2];
const chord=root+prog[Math.floor(bar/2)%4];
if(s16%4===0)this.tone(150,t,0.24,"sine",0.85,42);                 /* kick */
if(s16%4===2)this.noise(t,0.05,0.16,7000);                          /* offbeat hat */
if(s16%2===1)this.noise(t,0.03,0.05,9000);                          /* ghost hat */
if(s16===4||s16===12){this.noise(t,0.16,0.3,1500);this.tone(190,t,0.1,"triangle",0.12)} /* clap */
const bassPat=[0,-1,0,-1,0,-1,7,-1,0,-1,0,-1,10,-1,7,-1];
if(bassPat[s16]>=0)this.tone(this.note(chord-12+bassPat[s16]),t,stepDur*1.8,"sawtooth",0.16);
const arpSeed=(it.id.length*7+it.bpm)%5;
if(s16%2===0){const n=minor[(step/2+arpSeed+bar)%8];
this.tone(this.note(chord+12+n),t,stepDur*2.2,"triangle",0.11)}
if(s16===0&&bar%2===0){[0,3,7].forEach(iv=>{                          /* pad */
const c=this.ctx,o=c.createOscillator(),g=c.createGain(),f=c.createBiquadFilter();
o.type="sawtooth";o.frequency.value=this.note(chord+iv);
f.type="lowpass";f.frequency.value=900;
g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.045,t+0.4);
g.gain.exponentialRampToValueAtTime(0.0001,t+stepDur*32);
o.connect(f);f.connect(g);g.connect(this.master);o.start(t);o.stop(t+stepDur*32+0.05)})}
}};
function playTrack(id){const t=trackById(id);
const rest=TRACKS.filter(x=>x.id!==id).map(x=>({kind:"track",id:x.id}));
Player.playQueue([{kind:"track",id}].concat(rest),0)}
function playMix(id){const rest=MIXES.filter(x=>x.id!==id).map(x=>({kind:"mix",id:x.id}));
Player.playQueue([{kind:"mix",id}].concat(rest),0)}
function waveBars(n){let h="";for(let i=0;i<(n||28);i++)
h+='<i style="height:'+(25+Math.abs(Math.sin(i*1.7))*70)+'%"></i>';return h}
function renderPlayer(){
let bar=$("#playerbar");
if(!Player.cur()){if(bar)bar.remove();return}
const it=Player.item(Player.cur());
if(!bar){bar=document.createElement("div");bar.id="playerbar";bar.className="player";
document.body.appendChild(bar);
const qp=document.createElement("div");qp.id="queuepanel";qp.className="queuepanel";
document.body.appendChild(qp)}
bar.innerHTML='<div class="inner">'+
'<img src="'+it.img+'" alt="">'+
'<div class="tinfo"><b>'+esc(it.title)+'</b><span>'+(Player.cur().kind==="mix"?"Live mix · ":"")+it.bpm+' BPM · '+esc(it.key||it.city||"")+'</span></div>'+
'<button class="pbtn" data-act="prev" aria-label="Previous">⏮</button>'+
'<button class="pbtn" id="playtoggle" data-act="toggle" aria-label="Play or pause">'+(Player.playing?"⏸":"▶")+'</button>'+
'<button class="pbtn" data-act="next" aria-label="Next">⏭</button>'+
'<span class="time" id="ptime">'+fmtDur(Player.elapsed())+' / '+fmtDur(it.dur)+'</span>'+
'<input type="range" id="seek" min="0" max="'+it.dur+'" step="1" value="'+Math.round(Player.elapsed())+'" aria-label="Seek">'+
'<span class="hideM" style="color:var(--mut)">🔊</span>'+
'<input type="range" id="vol" class="hideM" min="0" max="100" value="'+Math.round(Player.volume*100)+'" style="width:80px" aria-label="Volume">'+
'<select id="speed" class="hideM" aria-label="Playback speed">'+
[0.75,1,1.25,1.5].map(s=>'<option value="'+s+'"'+(Player.speed===s?" selected":"")+'>'+s+'×</option>').join("")+'</select>'+
'<button class="pbtn" data-act="queue" aria-label="Queue">☰</button></div>';
$("#seek").addEventListener("input",e=>Player.seek(+e.target.value));
$("#vol").addEventListener("input",e=>Player.setVolume(e.target.value/100));
$("#speed").addEventListener("change",e=>Player.setSpeed(+e.target.value));
paintQueue()}
function paintPlayerState(){const b=$("#playtoggle");if(b)b.textContent=Player.playing?"⏸":"▶";
$$(".wave").forEach(w=>w.classList.toggle("playing",Player.playing));paintQueue()}
function paintQueue(){const qp=$("#queuepanel");if(!qp)return;
qp.innerHTML="<h3>Up next</h3>"+(Player.queue.length?Player.queue.map((q,i)=>{
const it=Player.item(q);if(!it)return"";
return '<div class="qitem'+(i===Player.idx?" now":"")+'"><img src="'+it.img+'" alt="">'+
'<div style="flex:1"><b>'+esc(it.title)+'</b><br><span style="color:var(--mut);font-size:.83rem">'+
(q.kind==="mix"?"Live mix":"Track")+" · "+fmtDur(it.dur)+'</span></div>'+
'<button class="btn sm ghost" data-act="qgo" data-i="'+i+'">Play</button>'+
'<button class="btn sm ghost" data-act="qdel" data-i="'+i+'" aria-label="Remove">✕</button></div>'}).join("")
:'<p style="color:var(--mut)">Queue is empty.</p>')+
'<div class="row" style="margin-top:10px"><button class="btn sm ghost" data-act="qclear">Clear queue</button></div>'}

/* ---------------- layout ---------------- */
const NAV=[["music.html","Music"],["mixes.html","Mixes"],["tour.html","Tour"],
["booking.html","Booking"],["merch.html","Merch"],["press.html","Press Kit"],
["gallery.html","Gallery"],["fanclub.html","Fan Club"],["about.html","About"]];
function layout(page,body){
const u=me();
const ticker=GIGS.slice(0,8).map(g=>"<span>"+esc(g.city)+" · "+fmtDate(g.date)+" · <b>"+esc(g.title)+"</b></span>").join("");
return '<header><div class="hbar">'+
'<a class="logo" href="index.html"><span class="vinyl"></span>DJ&nbsp;<span class="grad">NovaPulse</span></a>'+
'<button class="iconbtn burger" id="burger" aria-label="Menu">☰</button>'+
'<nav class="main" id="mainnav">'+NAV.map(n=>'<a href="'+n[0]+'"'+(page===n[0]?' class="on"':"")+">"+n[1]+"</a>").join("")+"</nav>"+
'<div class="hacts">'+
'<button class="iconbtn" id="themebtn" aria-label="Toggle theme" title="Light / dark">◐</button>'+
'<a class="iconbtn" href="checkout.html" aria-label="Cart" style="display:grid;place-items:center">🛒<span class="badge cartbadge" style="display:none">0</span></a>'+
(u?'<a class="btn sm" href="dashboard.html">Hi, '+esc(firstName(u))+'</a>'
  :'<a class="btn sm ghost" href="login.html">Log in</a><a class="btn sm" href="signup.html">Join</a>')+
"</div></div></header>"+
'<div class="ticker noprint"><div class="track">'+ticker+ticker+"</div></div>"+
"<main>"+body+"</main>"+
'<footer class="site"><div class="wrap"><div class="fgrid">'+
'<div><a class="logo" href="index.html"><span class="vinyl"></span>DJ&nbsp;<span class="grad">NovaPulse</span></a>'+
'<p style="color:var(--mut);margin-top:12px">Bangla-fusion house, melodic techno and festival sets from Dhaka to the world. Pulse Room Studio, Banani, Dhaka 1213.</p>'+
'<p style="color:var(--mut);margin-top:8px">Booking: <a href="mailto:booking@novapulse.music" style="display:inline">booking@novapulse.music</a><br>'+
'Press: <a href="mailto:press@novapulse.music" style="display:inline">press@novapulse.music</a><br>'+
'Phone / WhatsApp: <a href="tel:+8801712345678" style="display:inline">+880 1712-345678</a></p></div>'+
"<div><h4>Listen</h4>"+[["music.html","All releases"],["mixes.html","Live mixes"],["fanclub.html","Fan club"],["merch.html","Merch store"]].map(l=>'<a href="'+l[0]+'">'+l[1]+"</a>").join("")+"</div>"+
"<div><h4>Live</h4>"+[["tour.html","Tour dates & tickets"],["booking.html","Book a show"],["press.html","Press kit (EPK)"],["gallery.html","Gallery"]].map(l=>'<a href="'+l[0]+'">'+l[1]+"</a>").join("")+"</div>"+
"<div><h4>Help</h4>"+[["faq.html","FAQ"],["contact.html","Contact"],["about.html","About NovaPulse"],["dashboard.html","My account"],["checkout.html","Cart & checkout"]].map(l=>'<a href="'+l[0]+'">'+l[1]+"</a>").join("")+"</div>"+
'</div><p class="copy">© 2027 DJ NovaPulse · Pulse Room, Banani, Dhaka · All music original. Promo code <b>NOVA10</b> for 10% off at checkout.</p></div></footer>'}
function mount(page,html){document.body.innerHTML=layout(page,html);
const b=$("#burger");if(b)b.onclick=()=>$("#mainnav").classList.toggle("open");
const tb=$("#themebtn");if(tb)tb.onclick=()=>{
const cur=document.documentElement.getAttribute("data-theme")==="light"?"dark":"light";
document.documentElement.setAttribute("data-theme",cur);store.set("theme",cur);
toast(cur==="light"?"Light theme on":"Dark theme on")};
paintCartBadge();renderPlayer();paintPlayerState()}
function secHead(kick,title,lead){return '<p class="kick">'+kick+"</p><h2>"+title+"</h2>"+
(lead?'<p class="lead">'+lead+"</p>":"")}
function trackCard(t){const saved=store.get("saved",[]).includes(t.id);
return '<article class="card"><img class="cover" src="'+t.img+'" alt="'+esc(t.title)+' artwork">'+
'<div class="pad"><div class="spread"><span class="chip mint">'+t.type+"</span>"+
'<span class="meta">'+t.bpm+" BPM · "+esc(t.key)+"</span></div>"+
'<h3 style="margin:8px 0 2px"><a href="track.html?id='+t.id+'" style="color:var(--ink)">'+esc(t.title)+"</a></h3>"+
'<p class="meta">'+esc(t.genre)+(t.feat?" · "+esc(t.feat):"")+"<br>"+num(t.plays)+" plays · "+fmtDur(t.dur)+"</p>"+
'<div class="spread" style="margin-top:12px"><button class="playbtn sm" data-act="play-track" data-id="'+t.id+'" aria-label="Play '+esc(t.title)+'">▶</button>'+
'<span class="price">'+taka(t.price)+"</span></div>"+
'<div class="row" style="margin-top:10px"><button class="btn sm ghost" data-act="save-track" data-id="'+t.id+'">'+
(saved?"♥ Saved":"♡ Save")+'</button><button class="btn sm ghost" data-act="queue-track" data-id="'+t.id+'">+ Queue</button>'+
'<a class="btn sm ghost" href="track.html?id='+t.id+'">Details</a></div></div></article>'}
function gigRow(g,withQty){const left=seatsLeft(g),pct=Math.round(left/g.cap*100);
const d=new Date(g.date+"T20:00:00");
return '<article class="gig"><div class="date"><b>'+d.getDate()+"</b><span>"+
d.toLocaleDateString("en-GB",{month:"short"})+" "+d.getFullYear()+"</span></div>"+
"<div><h3>"+esc(g.title)+'</h3><p class="meta">📍 '+esc(g.venue)+", "+esc(g.city)+" · "+fmtDate(g.date)+
"<br>"+esc(g.note)+'</p><div class="row" style="margin-top:6px"><span class="chip">'+g.type+"</span>"+
(left===0?'<span class="chip pink">Sold out</span>':left<=100?'<span class="chip gold">Only '+left+" left</span>"
:'<span class="chip mint">'+left.toLocaleString()+" tickets left</span>")+"</div>"+
'<div class="bar'+(pct<20?" low":"")+'"><i style="width:'+Math.max(3,pct)+'%"></i></div></div>'+
'<div class="gact" style="text-align:right"><p class="price">'+taka(g.price)+'</p><p class="meta">per ticket</p>'+
(withQty&&left>0?'<div class="qty" style="margin:8px 0"><button data-act="tq" data-id="'+g.id+'" data-d="-1">−</button>'+
'<b id="tq-'+g.id+'">2</b><button data-act="tq" data-id="'+g.id+'" data-d="1">+</button></div>'+
'<button class="btn sm" data-act="buy-ticket" data-id="'+g.id+'">Get tickets</button>'
:left===0?'<button class="btn sm ghost" data-act="waitlist" data-id="'+g.id+'">Join waitlist</button>'
:'<a class="btn sm" href="tour.html">Get tickets</a>')+"</div></article>"}

/* ---------------- pages ---------------- */
function pageIndex(){
const latest=TRACKS[0],feat=MIXES[0];
mount("index.html",
'<section class="hero"><div class="wrap"><div>'+
'<p class="kick">Dhaka · Bangla Fusion House · Melodic Techno</p>'+
'<h1>DJ <span class="grad">NovaPulse</span></h1>'+
'<p class="sub">Dotara lines over festival basslines. Baul melodies at 124 BPM. From Banani rooftops to Brixton — this is the sound of a new Dhaka dancefloor.</p>'+
'<div class="row"><button class="btn mint" data-act="play-mix" data-id="'+feat.id+'">▶ Play the latest set</button>'+
'<a class="btn ghost" href="tour.html">Tour dates & tickets</a>'+
'<a class="btn ghost" href="booking.html">Book NovaPulse</a></div>'+
'<div class="card" style="margin-top:26px"><div class="pad"><div class="spread">'+
'<div><p class="kick" style="margin:0">Latest release</p><h3>'+esc(latest.title)+" <span style='color:var(--mut);font-size:.9rem'>"+esc(latest.feat)+"</span></h3>"+
'<p class="meta">'+latest.genre+" · "+latest.bpm+" BPM · "+num(latest.plays)+' plays</p></div>'+
'<button class="playbtn" data-act="play-track" data-id="'+latest.id+'" aria-label="Play latest release">▶</button></div>'+
'<div class="wave" style="margin-top:12px">'+waveBars(42)+"</div></div></div>"+
'<div class="stats">'+
[["214+","Shows played"],["38","Cities"],["16.4M","Streams"],["9","Countries"]].map(s=>
'<div class="stat"><b>'+s[0]+"</b><span>"+s[1]+"</span></div>").join("")+"</div></div>"+
'<div class="heroimg"><img src="images/hero-dj.jpg" alt="DJ NovaPulse at the decks">'+
'<div class="float"><b>Next show</b><br><span style="color:var(--mut)">'+esc(GIGS[0].title)+"<br>"+
fmtDate(GIGS[0].date)+" · "+esc(GIGS[0].city)+'</span><br><a class="btn sm mint" style="margin-top:8px" href="tour.html">Tickets '+taka(GIGS[0].price)+"</a></div></div>"+
"</div></section>"+
'<section class="sec"><div class="wrap">'+secHead("Listen","Featured live mix","Recorded live, played right here in your browser — press play and the set runs with full controls, queue and speed.")+
'<div class="card"><div class="split" style="gap:0"><img class="wide" style="height:100%" src="'+feat.img+'" alt="'+esc(feat.title)+'">'+
'<div class="pad" style="padding:26px"><span class="chip pink">Live recording</span>'+
'<h3 style="font-size:1.7rem;margin:8px 0">'+esc(feat.title)+"</h3>"+
'<p class="meta">'+esc(feat.event)+" · "+fmtDate(feat.date)+"<br>"+feat.tracks+" tracks · "+fmtDur(feat.dur)+" · "+num(feat.plays)+" plays</p>"+
"<p style='margin:10px 0'>"+esc(feat.desc)+"</p>"+
'<div class="wave" style="margin:12px 0">'+waveBars(46)+"</div>"+
'<div class="row"><button class="btn" data-act="play-mix" data-id="'+feat.id+'">▶ Play set</button>'+
'<a class="btn ghost" href="mixes.html">All mixes</a></div></div></div></div></div></section>'+
'<section class="sec alt"><div class="wrap">'+secHead("On tour","Next gigs","Clubs, festivals, weddings and corporate nights across Bangladesh — plus Kolkata, Dubai, Kuala Lumpur and London.")+
'<div style="margin-top:22px">'+GIGS.slice(0,4).map(g=>gigRow(g,true)).join("")+"</div>"+
'<a class="btn ghost" href="tour.html">See all '+GIGS.length+' dates</a></div></section>'+
'<section class="sec"><div class="wrap"><div class="spread"><div>'+secHead("Discography","Latest releases")+
'</div><a class="btn ghost" href="music.html">All music</a></div>'+
'<div class="grid g4" style="margin-top:20px">'+TRACKS.slice(0,4).map(trackCard).join("")+"</div></div></section>"+
'<section class="sec alt"><div class="wrap"><div class="split"><div>'+
secHead("For promoters & planners","Book the night everyone talks about",
"Club residencies, sangeets, corporate galas and festival headline sets — transparent packages, a live fee estimator and a booking team that replies within two working days.")+
'<ul class="tick"><li>Packages from '+taka(85000)+' with full backup rig</li>'+
"<li>Wedding planning call and shared playlist included</li>"+
"<li>Sound, lighting and LED add-ons in one quote</li></ul>"+
'<div class="row"><a class="btn" href="booking.html">Packages & estimator</a>'+
'<a class="btn ghost" href="press.html">Press kit (EPK)</a></div></div>'+
'<img class="heroimg2" src="images/decks-hands.jpg" alt="NovaPulse mixing live"></div></div></section>'+
'<section class="sec"><div class="wrap">'+secHead("Press","What they say")+
'<div class="grid g4" style="margin-top:20px">'+QUOTES.map(q=>
'<blockquote class="quote"><p>“'+esc(q.q)+'”</p><footer>— '+esc(q.s)+"</footer></blockquote>").join("")+
"</div></div></section>"+
'<section class="sec alt"><div class="wrap"><div class="split"><div>'+
secHead("Fan club","First to know, first in line",
"Tell us your city and we will alert you before tickets go on general sale there. Pulse members get a 48-hour head start on every show.")+
'<form id="fanform" novalidate><div class="tools" style="margin:14px 0 0">'+
'<input type="email" id="fan-email" aria-label="Your email" style="flex:1;min-width:200px;width:auto">'+
'<select id="fan-city" aria-label="Your city">'+["Dhaka","Chattogram","Sylhet","Khulna","Rajshahi","Barishal","Cox's Bazar","Kolkata","Dubai","Kuala Lumpur","London","Other"].map(c=>"<option>"+c+"</option>").join("")+"</select>"+
'<button class="btn mint" type="submit">Alert me</button></div>'+
'<p class="err" id="fan-err">Please enter a valid email address.</p></form>'+
'<p class="meta" style="color:var(--mut);margin-top:8px">One email per city announcement. No noise, unsubscribe anytime.</p></div>'+
'<img class="heroimg2" src="images/crowd-amber.jpg" alt="Fans with hands raised"></div>'+
'<div class="card" style="margin-top:34px"><div class="pad spread"><div><h3>The Pulse Letter</h3>'+
'<p class="meta">Monthly: unreleased edits, studio notes and presale codes.</p></div>'+
'<form id="newsform" class="row" novalidate><input type="email" id="news-email" aria-label="Newsletter email" style="width:240px">'+
'<button class="btn" type="submit">Subscribe</button></form></div></div>'+
"</div></section>");
$("#fanform").onsubmit=e=>{e.preventDefault();const em=$("#fan-email").value.trim();
if(!emailOk(em)){$("#fan-err").style.display="block";return}
const fans=store.get("fans",[]);fans.push({email:em,city:$("#fan-city").value,at:Date.now()});
store.set("fans",fans);toast("You are on the "+$("#fan-city").value+" alert list. See you at the front.");
e.target.reset()};
$("#newsform").onsubmit=e=>{e.preventDefault();const em=$("#news-email").value.trim();
if(!emailOk(em)){toast("Please enter a valid email for the newsletter.");return}
const n=store.get("newsletter",[]);if(!n.includes(em))n.push(em);store.set("newsletter",n);
toast("Subscribed to The Pulse Letter. First issue lands soon.");e.target.reset()}}

function pageMusic(){
mount("music.html",'<section class="sec"><div class="wrap">'+
secHead("Discography","Music","Sixteen original releases — singles, EPs and remixes. Every track plays instantly; downloads are yours to keep, and NOVA10 takes 10% off.")+
'<div class="tools"><input type="search" id="q" aria-label="Search releases">'+
'<select id="genre" aria-label="Genre"><option value="">All genres</option>'+
[...new Set(TRACKS.map(t=>t.genre))].map(g=>"<option>"+g+"</option>").join("")+"</select>"+
'<select id="type" aria-label="Type"><option value="">All types</option><option>Single</option><option>EP</option><option>Remix</option></select>'+
'<select id="sort" aria-label="Sort"><option value="new">Newest first</option><option value="plays">Most played</option>'+
'<option value="bpm">BPM: low to high</option><option value="bpmh">BPM: high to low</option></select>'+
'<button class="btn sm ghost" id="viewbtn">☰ List view</button></div>'+
'<p class="meta" id="count" style="color:var(--mut)"></p>'+
'<div class="grid g4" id="results" style="margin-top:16px"></div></div></section>');
let list=false;
function draw(){const q=$("#q").value.toLowerCase(),g=$("#genre").value,ty=$("#type").value,s=$("#sort").value;
let r=TRACKS.filter(t=>(!g||t.genre===g)&&(!ty||t.type===ty)&&
(t.title+" "+t.genre+" "+t.feat).toLowerCase().includes(q));
r.sort((a,b)=>s==="plays"?b.plays-a.plays:s==="bpm"?a.bpm-b.bpm:s==="bpmh"?b.bpm-a.bpm:b.date.localeCompare(a.date));
$("#count").textContent=r.length+" of "+TRACKS.length+" releases";
$("#results").className="grid "+(list?"g2 listview":"g4");
$("#results").innerHTML=r.length?r.map(trackCard).join(""):
'<div class="empty" style="grid-column:1/-1"><div class="big">🎧</div>No releases match that search. Try another genre or clear the filters.</div>'}
["q","genre","type","sort"].forEach(id=>$("#"+id).addEventListener("input",draw));
$("#viewbtn").onclick=()=>{list=!list;$("#viewbtn").textContent=list?"▦ Grid view":"☰ List view";draw()};
draw()}

function pageTrack(){
const id=new URLSearchParams(location.search).get("id");
const t=trackById(id)||TRACKS[0];
const saved=store.get("saved",[]).includes(t.id);
const liked=store.get("liked",[]).includes(t.id);
const related=TRACKS.filter(x=>x.id!==t.id&&(x.genre===t.genre||x.type===t.type)).slice(0,4);
mount("music.html",'<section class="sec"><div class="wrap">'+
'<p><a href="music.html">← All releases</a></p>'+
'<div class="split" style="margin-top:16px;align-items:start"><div>'+
'<img class="heroimg2" src="'+t.img+'" alt="'+esc(t.title)+' artwork">'+
'<div class="wave" style="margin-top:16px">'+waveBars(48)+"</div></div><div>"+
'<span class="chip mint">'+t.type+"</span> <span class='chip'>"+esc(t.genre)+"</span>"+
'<h1 style="font-size:clamp(2.2rem,5vw,3.6rem);margin:10px 0 4px">'+esc(t.title)+"</h1>"+
(t.feat?'<p class="lead">'+esc(t.feat)+"</p>":"")+
"<p style='margin:12px 0'>"+esc(t.desc)+"</p>"+
'<table><tr><th>Tempo</th><td>'+t.bpm+' BPM</td><th>Key</th><td>'+esc(t.key)+"</td></tr>"+
"<tr><th>Length</th><td>"+fmtDur(t.dur)+"</td><th>Released</th><td>"+fmtDate(t.date)+"</td></tr>"+
"<tr><th>Plays</th><td>"+num(t.plays)+"</td><th>Download</th><td>"+taka(t.price)+"</td></tr></table>"+
'<p class="meta" style="color:var(--mut);margin:12px 0">'+esc(t.credits)+"</p>"+
'<div class="row"><button class="btn mint" data-act="play-track" data-id="'+t.id+'">▶ Play</button>'+
'<button class="btn ghost" data-act="queue-track" data-id="'+t.id+'">+ Queue</button>'+
'<button class="btn ghost" data-act="like-track" data-id="'+t.id+'">'+(liked?"♥ Liked":"♡ Like")+"</button>"+
'<button class="btn ghost" data-act="save-track" data-id="'+t.id+'">'+(saved?"♥ Saved":"♡ Save")+"</button></div>"+
'<div class="row" style="margin-top:12px"><button class="btn" data-act="buy-track" data-id="'+t.id+'">Buy download · '+taka(t.price)+"</button>"+
'<select id="plsel" style="width:auto" aria-label="Playlist"><option value="">Add to playlist…</option>'+
store.get("playlists",[]).map((p,i)=>'<option value="'+i+'">'+esc(p.name)+"</option>").join("")+
'<option value="new">＋ New playlist</option></select></div>'+
'<p class="notice" style="margin-top:16px">Download includes WAV + MP3 and the cover art, delivered to your dashboard library after checkout. Promo code <b>NOVA10</b> saves 10%.</p>'+
"</div></div>"+
'<h2 style="margin-top:48px">You may also like</h2>'+
'<div class="grid g4" style="margin-top:18px">'+related.map(trackCard).join("")+"</div>"+
"</div></section>");
$("#plsel").onchange=e=>{const v=e.target.value;if(v==="")return;
const pls=store.get("playlists",[]);
if(v==="new"){const name=prompt("Playlist name:","My Pulse Picks");if(!name)return;
pls.push({name,tracks:[t.id]});toast("Playlist “"+name+"” created with "+t.title)}
else{const p=pls[+v];if(!p.tracks.includes(t.id))p.tracks.push(t.id);
toast(t.title+" added to “"+p.name+"”")}
store.set("playlists",pls);e.target.value=""}}

function pageMixes(){
mount("mixes.html",'<section class="sec"><div class="wrap">'+
secHead("Recorded live","Mixes & sets","Full recorded sets from clubs, festivals, beaches and rooftops. Press play — skip, queue and change speed with the player bar.")+
'<div class="grid g2" style="margin-top:24px">'+MIXES.map(m=>
'<article class="card"><img class="wide" src="'+m.img+'" alt="'+esc(m.title)+'">'+
'<div class="pad"><div class="spread"><span class="chip pink">Live mix</span>'+
'<span class="meta">'+fmtDur(m.dur)+" · "+m.tracks+" tracks</span></div>"+
'<h3 style="font-size:1.45rem;margin:8px 0 2px">'+esc(m.title)+"</h3>"+
'<p class="meta">📍 '+esc(m.event)+", "+esc(m.city)+" · "+fmtDate(m.date)+"<br>"+
m.bpm+" BPM · "+num(m.plays)+" plays</p><p style='margin:8px 0'>"+esc(m.desc)+"</p>"+
'<div class="wave" style="margin:10px 0">'+waveBars(40)+"</div>"+
'<div class="row"><button class="btn mint" data-act="play-mix" data-id="'+m.id+'">▶ Play set</button>'+
'<button class="btn ghost" data-act="queue-mix" data-id="'+m.id+'">+ Queue</button></div>'+
"</div></article>").join("")+"</div></div></section>")}

function pageTour(){
mount("tour.html",'<section class="sec"><div class="wrap">'+
secHead("On tour","Tour dates & tickets","Every date with live ticket counts. Choose your quantity, check out with bKash, Nagad or card, and your tickets land in your dashboard instantly.")+
'<div class="tools"><input type="search" id="q" aria-label="Search gigs">'+
'<select id="city" aria-label="City"><option value="">All cities</option>'+
[...new Set(GIGS.map(g=>g.city))].map(c=>"<option>"+c+"</option>").join("")+"</select>"+
'<select id="month" aria-label="Month"><option value="">All months</option>'+
[...new Set(GIGS.map(g=>g.date.slice(0,7)))].sort().map(m=>'<option value="'+m+'">'+
new Date(m+"-15T12:00:00").toLocaleDateString("en-GB",{month:"long",year:"numeric"})+"</option>").join("")+"</select>"+
'<select id="type" aria-label="Event type"><option value="">All types</option>'+
[...new Set(GIGS.map(g=>g.type))].map(t=>"<option>"+t+"</option>").join("")+"</select>"+
'<select id="sort" aria-label="Sort"><option value="date">Date order</option>'+
'<option value="price">Price: low to high</option><option value="left">Selling fast</option></select></div>'+
'<p class="meta" id="count" style="color:var(--mut)"></p>'+
'<div id="results" style="margin-top:16px"></div>'+
'<h2 style="margin-top:44px">Recent shows</h2><div style="overflow-x:auto;margin-top:16px"><table>'+
"<tr><th>Date</th><th>Show</th><th>Venue</th><th>City</th><th>Crowd</th></tr>"+
PAST.map(p=>"<tr><td>"+fmtDate(p.date)+"</td><td><b>"+esc(p.title)+"</b></td><td>"+esc(p.venue)+
"</td><td>"+esc(p.city)+"</td><td>"+esc(p.crowd)+"</td></tr>").join("")+"</table></div>"+
'<p class="notice" style="margin-top:18px">Fan-club Pulse and VIP members get 48-hour early access to every on-sale. <a href="fanclub.html">Join the fan club</a> · Promo code <b>NOVA10</b> saves 10% on tickets.</p>'+
"</div></section>");
function draw(){const q=$("#q").value.toLowerCase(),c=$("#city").value,m=$("#month").value,
ty=$("#type").value,s=$("#sort").value;
let r=GIGS.filter(g=>(!c||g.city===c)&&(!m||g.date.startsWith(m))&&(!ty||g.type===ty)&&
(g.title+" "+g.venue+" "+g.city).toLowerCase().includes(q));
r.sort((a,b)=>s==="price"?a.price-b.price:s==="left"?seatsLeft(a)-seatsLeft(b):a.date.localeCompare(b.date));
$("#count").textContent=r.length+" upcoming shows";
$("#results").innerHTML=r.length?r.map(g=>gigRow(g,true)).join(""):
'<div class="empty"><div class="big">🎟️</div>No shows match those filters yet. Try another city or month.</div>'}
["q","city","month","type","sort"].forEach(id=>$("#"+id).addEventListener("input",draw));
draw()}

function pageBooking(){
mount("booking.html",'<section class="sec"><div class="wrap">'+
secHead("Book NovaPulse","Booking","Transparent packages for clubs, weddings, corporate nights and festivals. Estimate your fee live, then send an inquiry — replies within two working days.")+
'<div class="grid g4" style="margin-top:24px">'+PACKAGES.map(p=>
'<article class="card pkg'+(p.hot?" hot":"")+'"><img class="wide" src="'+p.img+'" alt="'+p.name+'">'+
'<div class="pad">'+(p.hot?'<span class="chip mint">Most booked</span>':"")+
'<h3 style="font-size:1.4rem;margin:6px 0">'+p.name+"</h3>"+
'<p class="price">'+taka(p.price)+' <span style="color:var(--mut);font-size:.85rem">'+p.unit+"</span></p>"+
'<ul class="tick">'+p.feats.map(f=>"<li>"+f+"</li>").join("")+"</ul>"+
'<button class="btn sm" data-act="pick-package" data-name="'+p.name+'">Inquire for this package</button>'+
"</div></article>").join("")+"</div>"+
'<div class="split" style="margin-top:48px;align-items:start"><div>'+
secHead("Fee estimator","Estimate your night","Adjust the details — the estimate updates live. Final quote confirmed by the booking team with availability.")+
'<div class="field"><label for="est-type">Event type</label><select id="est-type">'+
PACKAGES.map(p=>'<option value="'+p.price+'">'+p.name+" — from "+taka(p.price)+"</option>").join("")+"</select></div>"+
'<div class="field"><label for="est-hours">Set length: <b id="est-hours-v">4 hours</b></label>'+
'<input type="range" id="est-hours" min="2" max="8" step="1" value="4"></div>'+
'<div class="field"><label for="est-city">Event city</label><select id="est-city">'+
[["Dhaka",0],["Chattogram",25000],["Sylhet",30000],["Khulna",30000],["Rajshahi",30000],["Cox's Bazar",45000],
["Kolkata",120000],["Dubai",280000],["Kuala Lumpur",240000],["London",450000]].map(c=>
'<option value="'+c[1]+'">'+c[0]+(c[1]?" (travel +"+taka(c[1])+")":" (no travel fee)")+"</option>").join("")+"</select></div>"+
'<div class="field"><label>Production add-ons</label>'+
ADDONS.map((a,i)=>'<label style="font-weight:500"><input type="checkbox" class="est-addon" value="'+a[1]+'" style="width:auto"> '+
a[0]+" — "+taka(a[1])+"</label>").join("")+"</div>"+
'<div class="notice"><p class="meta">Estimated total</p><p class="price" id="est-total" style="font-size:2.2rem"></p>'+
'<p class="meta" id="est-note"></p></div></div>'+
'<div><h2 style="font-size:2rem">Send an inquiry</h2>'+
'<form id="inqform" novalidate style="margin-top:14px">'+
'<div class="field" id="f-name"><label for="iq-name">Your name</label><input id="iq-name" autocomplete="name">'+
'<p class="err">Please tell us your name.</p></div>'+
'<div class="field" id="f-email"><label for="iq-email">Email</label><input id="iq-email" type="email" autocomplete="email">'+
'<p class="err">Please enter a valid email.</p></div>'+
'<div class="field"><label for="iq-type">Event type</label><select id="iq-type">'+
PACKAGES.map(p=>"<option>"+p.name+"</option>").join("")+"<option>Private party</option></select></div>"+
'<div class="field" id="f-date"><label for="iq-date">Event date</label><input id="iq-date" type="date">'+
'<p class="err">Pick a future date for your event.</p></div>'+
'<div class="field" id="f-venue"><label for="iq-venue">Venue & city</label><input id="iq-venue">'+
'<p class="err">Where is the event? Venue and city, please.</p></div>'+
'<div class="grid g2"><div class="field" id="f-guests"><label for="iq-guests">Expected guests</label>'+
'<input id="iq-guests" type="number" min="10" max="50000"><p class="err">Guest count helps us size the rig (10+).</p></div>'+
'<div class="field" id="f-budget"><label for="iq-budget">Budget (৳)</label>'+
'<input id="iq-budget" type="number" min="10000" step="5000"><p class="err">A rough budget (at least ৳10,000) helps us quote fast.</p></div></div>'+
'<div class="field"><label for="iq-notes">Anything else?</label><textarea id="iq-notes" rows="3"></textarea></div>'+
'<button class="btn mint" type="submit" style="width:100%;justify-content:center">Send inquiry</button>'+
'<p class="meta" style="color:var(--mut);margin-top:8px">Saved to your dashboard with a reference code. 30% advance confirms the date after we reply.</p>'+
"</form></div></div></div></section>");
function estimate(){const base=+$("#est-type").value,h=+$("#est-hours").value,
travel=+$("#est-city").value;
const addons=$$(".est-addon").filter(x=>x.checked).reduce((a,x)=>a+ +x.value,0);
const extraHours=Math.max(0,h-4)*15000;
$("#est-hours-v").textContent=h+" hours";
$("#est-total").textContent=taka(base+extraHours+travel+addons);
$("#est-note").textContent="Base "+taka(base)+(extraHours?" + extra hours "+taka(extraHours):"")+
(travel?" + travel "+taka(travel):"")+(addons?" + production "+taka(addons):"")+
". Final quote may vary with date and venue."}
["est-type","est-hours","est-city"].forEach(id=>$("#"+id).addEventListener("input",estimate));
$$(".est-addon").forEach(x=>x.addEventListener("change",estimate));estimate();
$("#inqform").onsubmit=e=>{e.preventDefault();
const v=id=>$("#"+id).value.trim();let ok=true;
const mark=(fid,bad)=>{$("#"+fid).classList.toggle("bad",bad);if(bad)ok=false};
mark("f-name",v("iq-name").length<2);mark("f-email",!emailOk(v("iq-email")));
const d=v("iq-date");mark("f-date",!d||new Date(d+"T23:59:59")<new Date());
mark("f-venue",v("iq-venue").length<3);
mark("f-guests",!(+v("iq-guests")>=10));mark("f-budget",!(+v("iq-budget")>=10000));
if(!ok){toast("A few fields need attention — check the highlighted ones.");return}
const ref=uid("NP-BK");
const list=store.get("inquiries",[]);
list.push({ref,name:v("iq-name"),email:v("iq-email"),type:$("#iq-type").value,date:d,
venue:v("iq-venue"),guests:+v("iq-guests"),budget:+v("iq-budget"),notes:v("iq-notes"),
estimate:$("#est-total").textContent,status:"Received",at:Date.now()});
store.set("inquiries",list);
toast("Inquiry sent! Reference "+ref+" — we reply within two working days.");
e.target.reset();window.scrollTo({top:0,behavior:"smooth"})}}

function merchCard(m){return '<article class="card"><img class="cover" src="'+m.img+'" alt="'+esc(m.name)+'">'+
'<div class="pad"><div class="spread"><span class="chip">'+m.cat+'</span><span class="meta">★ '+m.rating+"</span></div>"+
'<h3 style="margin:8px 0 2px">'+esc(m.name)+'</h3><p class="meta">'+esc(m.desc)+"</p>"+
'<p style="margin-top:8px"><span class="price">'+taka(m.price)+"</span>"+
(m.old?'<span class="old">'+taka(m.old)+"</span>":"")+"</p>"+
'<div class="row" style="margin:10px 0" data-sizes="'+m.id+'">'+
m.sizes.map((s,i)=>'<button class="sizebtn'+(i===0?" sel":"")+'" data-act="size" data-id="'+m.id+'" data-size="'+esc(s)+'">'+esc(s)+"</button>").join("")+"</div>"+
'<p class="meta">'+(m.stock<=15?'<span style="color:var(--gold)">Only '+m.stock+" left</span>":m.stock+" in stock")+"</p>"+
'<button class="btn sm" style="margin-top:10px" data-act="buy-merch" data-id="'+m.id+'">Add to cart</button>'+
"</div></article>"}
function pageMerch(){
mount("merch.html",'<section class="sec"><div class="wrap">'+
secHead("Store","Merch","Tour wardrobe, vinyl, cassettes and prints. Ships across Bangladesh in 3–5 working days; NOVA10 saves 10%.")+
'<div class="tools"><input type="search" id="q" aria-label="Search merch">'+
'<select id="cat" aria-label="Category"><option value="">All categories</option>'+
[...new Set(MERCH.map(m=>m.cat))].map(c=>"<option>"+c+"</option>").join("")+"</select>"+
'<select id="sort" aria-label="Sort"><option value="pop">Most loved</option>'+
'<option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></div>'+
'<p class="meta" id="count" style="color:var(--mut)"></p>'+
'<div class="grid g4" id="results" style="margin-top:16px"></div></div></section>');
function draw(){const q=$("#q").value.toLowerCase(),c=$("#cat").value,s=$("#sort").value;
let r=MERCH.filter(m=>(!c||m.cat===c)&&(m.name+" "+m.cat+" "+m.desc).toLowerCase().includes(q));
r.sort((a,b)=>s==="low"?a.price-b.price:s==="high"?b.price-a.price:b.rating-a.rating);
$("#count").textContent=r.length+" products";
$("#results").innerHTML=r.length?r.map(merchCard).join(""):
'<div class="empty" style="grid-column:1/-1"><div class="big">🛍️</div>Nothing matches that search.</div>'}
["q","cat","sort"].forEach(id=>$("#"+id).addEventListener("input",draw));draw()}

function pageCheckout(){
const u=me();
mount("checkout.html",'<section class="sec"><div class="wrap">'+
secHead("Checkout","Cart & checkout","Merch, track downloads, gig tickets and fan-club membership — one cart, paid by bKash, Nagad or card.")+
'<div class="split" style="align-items:start;margin-top:22px"><div id="cartbox"></div>'+
'<div class="formcard" style="margin:0;max-width:none"><h3 style="font-size:1.5rem">Payment</h3>'+
'<form id="payform" novalidate style="margin-top:14px">'+
'<div class="field" id="f-cname"><label for="co-name">Full name</label>'+
'<input id="co-name" value="'+esc(u?u.name:"")+'" autocomplete="name"><p class="err">Please enter your name.</p></div>'+
'<div class="field" id="f-cemail"><label for="co-email">Email for tickets & receipts</label>'+
'<input id="co-email" type="email" value="'+esc(u?u.email:"")+'" autocomplete="email"><p class="err">Please enter a valid email.</p></div>'+
'<div class="field"><label for="co-address">Delivery address (for merch)</label><input id="co-address" autocomplete="street-address"></div>'+
'<div class="field"><label>Pay with</label><div class="radio-cards" id="paymethods">'+
[["bkash","bKash"],["nagad","Nagad"],["card","Card"]].map((p,i)=>
'<label class="'+(i===0?"sel":"")+'"><input type="radio" name="pay" value="'+p[0]+'"'+(i===0?" checked":"")+">"+p[1]+"</label>").join("")+
"</div></div>"+
'<div id="mobilepay"><div class="field" id="f-mobile"><label for="co-mobile">Mobile banking number</label>'+
'<input id="co-mobile" inputmode="numeric" autocomplete="tel"><p class="err">Enter an 11-digit number starting 01.</p></div></div>'+
'<div id="cardpay" style="display:none">'+
'<div class="field" id="f-card"><label for="co-card">Card number</label><input id="co-card" inputmode="numeric">'+
'<p class="err">Enter a 16-digit card number.</p></div>'+
'<div class="grid g2"><div class="field" id="f-exp"><label for="co-exp">Expiry (MM/YY)</label><input id="co-exp">'+
'<p class="err">Use MM/YY, in the future.</p></div>'+
'<div class="field" id="f-cvc"><label for="co-cvc">CVC</label><input id="co-cvc" inputmode="numeric">'+
'<p class="err">3 digits on the back.</p></div></div></div>'+
'<button class="btn mint" type="submit" id="paybtn" style="width:100%;justify-content:center">Pay now</button>'+
'<p class="meta" style="color:var(--mut);margin-top:8px">Tickets and downloads appear in your dashboard immediately after payment.</p>'+
"</form></div></div></div></section>");
let promo=store.get("promo",false);
function totals(){const c=cart();const sub=c.reduce((a,x)=>a+x.price*x.qty,0);
const hasMerch=c.some(x=>x.type==="merch");const ship=hasMerch?(sub>=3000?0:120):0;
const disc=promo?Math.round(sub*0.10):0;
return{sub,ship,disc,total:sub-disc+ship}}
function drawCart(){const c=cart(),t=totals();
$("#cartbox").innerHTML=c.length?
'<table><tr><th>Item</th><th>Qty</th><th>Amount</th><th></th></tr>'+
c.map(x=>"<tr><td><b>"+esc(x.name)+"</b>"+(x.meta?'<br><span style="color:var(--mut);font-size:.86rem">'+esc(x.meta)+"</span>":"")+
'</td><td><span class="qty"><button data-act="cart-qty" data-key="'+esc(x.key)+'" data-d="-1">−</button><b>'+x.qty+
'</b><button data-act="cart-qty" data-key="'+esc(x.key)+'" data-d="1">+</button></span></td>'+
"<td>"+taka(x.price*x.qty)+'</td><td><button class="btn sm ghost" data-act="cart-del" data-key="'+esc(x.key)+'">Remove</button></td></tr>').join("")+
"</table>"+
'<div class="tools" style="margin:16px 0 6px"><input id="promo" aria-label="Promo code" style="flex:1;width:auto" value="'+(promo?"NOVA10":"")+'">'+
'<button class="btn sm ghost" id="promobtn">Apply promo</button></div>'+
'<p class="meta" style="color:var(--mut)">Try <b>NOVA10</b> for 10% off.</p>'+
'<table style="margin-top:14px"><tr><td>Subtotal</td><td style="text-align:right">'+taka(t.sub)+"</td></tr>"+
(t.disc?'<tr><td>Promo NOVA10 (−10%)</td><td style="text-align:right;color:var(--mint)">−'+taka(t.disc)+"</td></tr>":"")+
'<tr><td>Delivery</td><td style="text-align:right">'+(t.ship?taka(t.ship):"Free / digital")+"</td></tr>"+
'<tr><td><b>Total</b></td><td style="text-align:right"><span class="price">'+taka(t.total)+"</span></td></tr></table>"
:'<div class="empty card"><div class="big">🛒</div><h3>Your cart is empty</h3>'+
'<p style="margin:8px 0 16px">Grab tickets, a download or something from the merch store.</p>'+
'<div class="row" style="justify-content:center"><a class="btn" href="tour.html">Tour tickets</a>'+
'<a class="btn ghost" href="merch.html">Merch</a><a class="btn ghost" href="music.html">Music</a></div></div>';
$("#paybtn").textContent=c.length?"Pay "+taka(t.total):"Cart is empty";
$("#paybtn").disabled=!c.length;
const pb=$("#promobtn");if(pb)pb.onclick=()=>{const code=$("#promo").value.trim().toUpperCase();
if(code==="NOVA10"){promo=true;store.set("promo",true);toast("NOVA10 applied — 10% off.")}
else{promo=false;store.set("promo",false);toast("That promo code is not valid.")}
drawCart()}}
window._drawCart=drawCart;drawCart();
$$("#paymethods input").forEach(r=>r.onchange=()=>{
$$("#paymethods label").forEach(l=>l.classList.toggle("sel",l.contains(r)&&r.checked));
const card=r.value==="card";
$("#cardpay").style.display=card?"":"none";
$("#mobilepay").style.display=card?"none":""});
$("#payform").onsubmit=e=>{e.preventDefault();const c=cart();if(!c.length)return;
const v=id=>$("#"+id).value.trim();let ok=true;
const mark=(fid,bad)=>{$("#"+fid).classList.toggle("bad",bad);if(bad)ok=false};
mark("f-cname",v("co-name").length<2);mark("f-cemail",!emailOk(v("co-email")));
const method=document.querySelector('input[name=pay]:checked').value;
if(method==="card"){mark("f-card",v("co-card").replace(/\D/g,"").length!==16);
const m=v("co-exp").match(/^(\d{2})\/(\d{2})$/);
mark("f-exp",!m||+m[1]<1||+m[1]>12||new Date(2000+ +m[2],+m[1])<new Date());
mark("f-cvc",!/^\d{3}$/.test(v("co-cvc")))}
else mark("f-mobile",!/^01\d{9}$/.test(v("co-mobile").replace(/\D/g,"")));
if(!ok){toast("Check the highlighted payment fields.");return}
const t=totals(),ref=uid("NP-ORD");
const order={ref,at:Date.now(),name:v("co-name"),email:v("co-email"),address:v("co-address"),
method,items:c,sub:t.sub,disc:t.disc,ship:t.ship,total:t.total,status:"Paid"};
const orders=store.get("orders",[]);orders.unshift(order);store.set("orders",orders);
const seats=store.get("seats",{});
c.forEach(x=>{if(x.type==="ticket"){const g=gigById(x.id);
seats[x.id]=Math.max(0,seatsLeft(g)-x.qty)}
if(x.type==="tier")store.set("fanclub",{tier:x.name.replace("Fan Club — ",""),since:Date.now(),ref})});
store.set("seats",seats);setCart([]);promo=false;store.set("promo",false);
mount("checkout.html",'<section class="sec"><div class="wrap"><div class="formcard" style="text-align:center">'+
'<div style="font-size:3.4rem">🎉</div><h2>Order confirmed</h2>'+
'<p class="lead" style="margin:10px auto">Thank you, '+esc(order.name.split(" ")[0])+". Your reference is <b>"+ref+"</b>."+
" Paid "+taka(t.total)+" by "+(method==="card"?"card":method==="bkash"?"bKash":"Nagad")+".</p>"+
'<table style="text-align:left;margin:18px 0"><tr><th>Item</th><th>Qty</th><th>Amount</th></tr>'+
c.map(x=>"<tr><td>"+esc(x.name)+(x.meta?" — "+esc(x.meta):"")+"</td><td>"+x.qty+"</td><td>"+taka(x.price*x.qty)+"</td></tr>").join("")+
"</table>"+
'<p class="meta" style="color:var(--mut)">Tickets, downloads and membership are in your dashboard now. A receipt was sent to '+esc(order.email)+".</p>"+
'<div class="row" style="justify-content:center;margin-top:18px"><a class="btn mint" href="dashboard.html">Go to my dashboard</a>'+
'<a class="btn ghost" href="tour.html">More shows</a></div></div></div></section>')}}

function pagePress(){
const shortBio="DJ NovaPulse is Dhaka's Bangla-fusion house pioneer: dotara and baul melodies rebuilt for festival dancefloors. With 214+ shows across nine countries and the breakout single Buriganga Nights (2.8M plays), NovaPulse headlines clubs, festivals, weddings and corporate nights across Bangladesh and on tour in Kolkata, Dubai, Kuala Lumpur and London.";
const longBio="NovaPulse began in a Mirpur bedroom studio in 2021, sampling rickshaw bells and river sounds between university lectures. The debut EP First Light (2024) announced a sound nobody else was making: Bengali folk instrumentation — dotara, ektara, harmonium — woven into melodic techno and house grooves with festival-scale drops. Baul Bassline and Load-Shedding Love turned that experiment into a movement, and Buriganga Nights (2026), featuring vocalist Riya Sen, became the anthem of a generation of Dhaka dancers.\n\nLive, NovaPulse is a headline act with a storyteller's instinct: sets arc from folk-fusion openers through melodic techno to hands-up festival finales, shaped in the moment around the room. Career highlights include closing Poush Mela's main stage before 20,000 people, a sold-out Dubai Marina debut, a monthly Club Pulse residency in Banani, and the Pulse Asia Tour. Off stage, NovaPulse runs Pulse Room studio in Banani, mentoring young Bangladeshi producers and recording folk musicians for future releases.";
const photos=[["images/hero-dj.jpg","Main press photo — live, black & white"],
["images/decks-hands.jpg","At the mixer, Club Pulse"],["images/festival-stage.jpg","Festival main stage"],
["images/studio-room.jpg","Pulse Room studio, Dhaka"],["images/crowd-amber.jpg","Crowd, Sylhet"],
["images/club-purple.jpg","Residency floor, Banani"]];
mount("press.html",'<section class="sec"><div class="wrap">'+
'<div class="spread"><div>'+secHead("Electronic press kit","Press kit")+"</div>"+
'<button class="btn ghost noprint" onclick="window.print()">🖨 Print / save PDF</button></div>'+
'<div class="split" style="align-items:start;margin-top:10px"><div>'+
'<img class="heroimg2" src="images/hero-dj.jpg" alt="DJ NovaPulse press photo">'+
'<div class="stats" style="grid-template-columns:repeat(2,1fr);margin-top:18px">'+
[["214+","Shows"],["16.4M","Streams"],["9","Countries"],["2.8M","Top single plays"]].map(s=>
'<div class="stat"><b>'+s[0]+"</b><span>"+s[1]+"</span></div>").join("")+"</div></div><div>"+
"<h3>Short bio</h3><p style='margin:8px 0'>"+shortBio+"</p>"+
'<button class="btn sm ghost noprint" data-act="copy" data-copy="short">Copy short bio</button>'+
'<h3 style="margin-top:24px">Long bio</h3>'+longBio.split("\n\n").map(p=>"<p style='margin:8px 0'>"+p+"</p>").join("")+
'<button class="btn sm ghost noprint" data-act="copy" data-copy="long">Copy long bio</button>'+
"</div></div>"+
'<h2 style="margin-top:48px">Top tracks</h2><div class="grid g4" style="margin-top:18px">'+
[...TRACKS].sort((a,b)=>b.plays-a.plays).slice(0,4).map(trackCard).join("")+"</div>"+
'<h2 style="margin-top:48px">Press photos</h2><p class="lead">High-resolution files for editorial and promotional use. Click download for the full image.</p>'+
'<div class="grid g3" style="margin-top:18px">'+photos.map(p=>
'<article class="card"><img class="wide" src="'+p[0]+'" alt="'+esc(p[1])+'"><div class="pad spread">'+
"<span>"+esc(p[1])+'</span><a class="btn sm" href="'+p[0]+'" download>Download</a></div></article>').join("")+"</div>"+
'<div class="split" style="margin-top:48px;align-items:start"><div><h2>Highlights</h2>'+
'<ul class="tick"><li>Closed Poush Mela main stage — 20,000+ crowd (2026)</li>'+
"<li>Sold-out Dubai Marina debut; Pulse Asia Tour (2026–27)</li>"+
"<li>Monthly Club Pulse residency, Banani — 12 editions</li>"+
"<li>Buriganga Nights: 2.8M plays, national radio rotation</li>"+
"<li>Festival headline sets in Dhaka, Chattogram, Sylhet, Cox's Bazar</li>"+
"<li>Pulse Room studio mentoring programme for young producers</li></ul></div>"+
"<div><h2>Tech rider</h2><ul class='tick'>"+
"<li>2 × club-standard media players + 4-channel mixer (or own controller)</li>"+
"<li>Booth monitors: 2 × 12\" powered, independent level control</li>"+
"<li>Main PA sized to venue; soundcheck 60 minutes before doors</li>"+
"<li>Lighting: haze permitted, strobe warnings at entry</li>"+
"<li>Visuals: LED wall content supplied (16:9, 1080p)</li>"+
"<li>Hospitality: quiet green room, water, towels; crew of two</li></ul></div></div>"+
'<h2 style="margin-top:48px">Contacts</h2><div class="grid g3" style="margin-top:18px">'+
[["Booking","Rahim Uddin, Booking Manager","booking@novapulse.music","+880 1712-345678"],
["Press","Sharmin Akter, Publicist","press@novapulse.music","+880 1812-345678"],
["Management","Pulse Room Management","mgmt@novapulse.music","+880 1912-345678"]].map(c=>
'<article class="card"><div class="pad"><p class="kick">'+c[0]+"</p><h3>"+c[1]+"</h3>"+
'<p class="meta" style="margin-top:6px"><a href="mailto:'+c[2]+'">'+c[2]+'</a><br>'+
'<a href="tel:'+c[3].replace(/[\s-]/g,"")+'">'+c[3]+"</a></p></div></article>").join("")+
"</div></div></section>");
window._bios={short:shortBio,long:longBio}}

function pageGallery(){
const cats=["All",...new Set(GALLERY.map(g=>g[1]))];
mount("gallery.html",'<section class="sec"><div class="wrap">'+
secHead("Gallery","On stage & in the studio","Live shots, crowds, studio days and backstage moments. Click any photo to view it large.")+
'<div class="tools">'+cats.map((c,i)=>'<button class="btn sm '+(i?"ghost":"")+'" data-cat="'+c+'">'+c+"</button>").join("")+"</div>"+
'<div class="gal" id="gal"></div></div></section>'+
'<div class="lightbox" id="lb"><img id="lbimg" alt=""><p class="cap" id="lbcap"></p>'+
'<div class="lbnav"><button class="btn ghost" id="lbprev">← Prev</button>'+
'<button class="btn ghost" id="lbclose">Close ✕</button>'+
'<button class="btn ghost" id="lbnext">Next →</button></div></div>');
let cur=GALLERY,idx=0;
function draw(cat){cur=cat==="All"?GALLERY:GALLERY.filter(g=>g[1]===cat);
$("#gal").innerHTML=cur.map((g,i)=>'<figure data-i="'+i+'"><img src="'+g[0]+'" alt="'+esc(g[2])+'" loading="lazy">'+
"<figcaption>"+esc(g[2])+'<br><span class="chip mint">'+g[1]+"</span></figcaption></figure>").join("");
$$("#gal figure").forEach(f=>f.onclick=()=>open(+f.dataset.i))}
function open(i){idx=(i+cur.length)%cur.length;
$("#lbimg").src=cur[idx][0];$("#lbcap").textContent=cur[idx][2]+" · "+cur[idx][1];
$("#lb").classList.add("open")}
$$("[data-cat]").forEach(b=>b.onclick=()=>{$$("[data-cat]").forEach(x=>x.classList.add("ghost"));
b.classList.remove("ghost");draw(b.dataset.cat)});
$("#lbclose").onclick=()=>$("#lb").classList.remove("open");
$("#lbprev").onclick=()=>open(idx-1);$("#lbnext").onclick=()=>open(idx+1);
$("#lb").onclick=e=>{if(e.target.id==="lb")$("#lb").classList.remove("open")};
document.onkeydown=e=>{if(!$("#lb").classList.contains("open"))return;
if(e.key==="Escape")$("#lb").classList.remove("open");
if(e.key==="ArrowLeft")open(idx-1);if(e.key==="ArrowRight")open(idx+1)};
draw("All")}

function pageFanclub(){
const fc=store.get("fanclub",null);
mount("fanclub.html",'<section class="sec"><div class="wrap">'+
secHead("Fan club","The Pulse Club","Early tickets, members-only mixes and guest-list nights. Join free, or step up for the full backstage pass.")+
(fc?'<p class="notice" style="margin:16px 0">You are a <b>'+esc(fc.tier)+"</b> member since "+
new Date(fc.since).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"})+
'. Manage your membership in the <a href="dashboard.html">dashboard</a>.</p>':"")+
'<div class="grid g3" style="margin-top:24px">'+TIERS.map((t,i)=>
'<article class="card pkg'+(i===1?" hot":"")+'"><div class="pad">'+
'<span class="chip '+(i===1?"mint":i===2?"gold":"")+'">'+t.tag+"</span>"+
'<h3 style="font-size:1.8rem;margin:8px 0">'+t.name+"</h3>"+
'<p class="price">'+(t.price?taka(t.price)+' <span style="color:var(--mut);font-size:.85rem">/ month</span>':"Free")+"</p>"+
'<ul class="tick">'+t.feats.map(f=>"<li>"+f+"</li>").join("")+"</ul>"+
(fc&&fc.tier===t.name?'<button class="btn ghost" disabled>Your current tier</button>'
:'<button class="btn '+(i===1?"mint":"")+'" data-act="join-tier" data-name="'+t.name+'" data-price="'+t.price+'">'+
(t.price?"Join "+t.name:"Join free")+"</button>")+
"</div></article>").join("")+"</div>"+
'<div class="split" style="margin-top:48px"><img class="heroimg2" src="images/crowd-blue.jpg" alt="Fan club crowd">'+
"<div>"+secHead("Member perks","Why join?",
"Presales sell out fast — Poush Mela early access went in eleven minutes. Members hear new edits first, get city alerts before public announcements, and VIPs walk the guest list at club nights.")+
'<ul class="tick"><li>48-hour early ticket access (Pulse & VIP)</li>'+
"<li>Members-only mixes and unreleased edits</li>"+
"<li>10% merch discount for Pulse, signed vinyl for VIP</li>"+
"<li>Cancel anytime from your dashboard</li></ul></div></div>"+
"</div></section>")}

function pageAbout(){
mount("about.html",'<section class="sec"><div class="wrap"><div class="split">'+
"<div>"+secHead("About","The NovaPulse story",
"From a Mirpur bedroom studio to festival main stages — NovaPulse builds dance music out of the sounds of home: dotara, ektara, rickshaw bells, river water and monsoon rain.")+
"<p style='margin-top:12px'>The idea was always simple: the folk music of Bengal already knows how to move a crowd. It just needed a bassline. Since the debut EP First Light in 2024, that idea has carried NovaPulse through 214 shows, a monthly Banani residency, sold-out nights in Dubai and a headline set before 20,000 people at Poush Mela.</p>"+
"<p style='margin-top:10px'>Off stage, Pulse Room studio in Banani records folk musicians and mentors young producers, so the next generation of Bangla fusion has somewhere to grow.</p>"+
'<div class="row" style="margin-top:18px"><a class="btn" href="music.html">Hear the music</a>'+
'<a class="btn ghost" href="booking.html">Book a show</a></div></div>'+
'<img class="heroimg2" src="images/hero-dj.jpg" alt="DJ NovaPulse live"></div>'+
'<div class="stats">'+[["214+","Shows"],["38","Cities"],["16.4M","Streams"],["2021","First track"]].map(s=>
'<div class="stat"><b>'+s[0]+"</b><span>"+s[1]+"</span></div>").join("")+"</div>"+
'<h2 style="margin-top:52px">Milestones</h2><div style="overflow-x:auto;margin-top:16px"><table>'+
"<tr><th>Year</th><th>Moment</th></tr>"+
[["2021","First bedroom recordings in Mirpur; rickshaw-bell recordings become a signature"],
["2024","Debut EP First Light; first festival set in Sylhet"],
["2025","Sari Sparkle becomes a wedding-season anthem; Club Pulse residency begins"],
["2026","Buriganga Nights breaks out (2.8M plays); Poush Mela main stage; Dubai debut"],
["2027","Pulse Asia & World Tour: Kolkata, Dubai, Kuala Lumpur, London"]].map(r=>
"<tr><td><b>"+r[0]+"</b></td><td>"+r[1]+"</td></tr>").join("")+"</table></div>"+
'<div class="grid g3" style="margin-top:36px">'+
[["images/studio-room.jpg","Pulse Room, Banani"],["images/decks-hands.jpg","The residency rig"],
["images/vocalist.jpg","Riya Sen, voice of Buriganga Nights"]].map(p=>
'<article class="card"><img class="wide" src="'+p[0]+'" alt="'+esc(p[1])+'"><div class="pad"><b>'+esc(p[1])+"</b></div></article>").join("")+
"</div></div></section>")}

function pageContact(){
mount("contact.html",'<section class="sec"><div class="wrap"><div class="split" style="align-items:start">'+
"<div>"+secHead("Contact","Talk to the team",
"Booking, press, fan mail or a wedding date in mind — write to us and we will get back within two working days.")+
'<div class="grid g2" style="margin-top:20px">'+
[["Booking","booking@novapulse.music","+880 1712-345678"],["Press","press@novapulse.music","+880 1812-345678"],
["Management","mgmt@novapulse.music","+880 1912-345678"],["Studio","Pulse Room, Road 5, Banani, Dhaka 1213",""]].map(c=>
'<article class="card"><div class="pad"><p class="kick">'+c[0]+"</p>"+
(c[1].includes("@")?'<a href="mailto:'+c[1]+'">'+c[1]+"</a>":"<span>"+c[1]+"</span>")+
(c[2]?'<br><a href="tel:'+c[2].replace(/[\s-]/g,"")+'">'+c[2]+"</a>":"")+"</div></article>").join("")+
"</div></div>"+
'<form id="cform" class="formcard" style="margin:0;max-width:none" novalidate>'+
'<div class="field" id="f-cn"><label for="ct-name">Your name</label><input id="ct-name" autocomplete="name">'+
'<p class="err">Please tell us your name.</p></div>'+
'<div class="field" id="f-ce"><label for="ct-email">Email</label><input id="ct-email" type="email" autocomplete="email">'+
'<p class="err">Please enter a valid email.</p></div>'+
'<div class="field"><label for="ct-topic">Topic</label><select id="ct-topic">'+
"<option>Booking</option><option>Press</option><option>Fan club</option><option>Tickets & orders</option><option>Other</option></select></div>"+
'<div class="field" id="f-cm"><label for="ct-msg">Message</label><textarea id="ct-msg" rows="5"></textarea>'+
'<p class="err">Write a few words (at least 10 characters).</p></div>'+
'<button class="btn mint" type="submit" style="width:100%;justify-content:center">Send message</button>'+
"</form></div></div></section>");
$("#cform").onsubmit=e=>{e.preventDefault();const v=id=>$("#"+id).value.trim();let ok=true;
const mark=(fid,bad)=>{$("#"+fid).classList.toggle("bad",bad);if(bad)ok=false};
mark("f-cn",v("ct-name").length<2);mark("f-ce",!emailOk(v("ct-email")));
mark("f-cm",v("ct-msg").length<10);
if(!ok){toast("Check the highlighted fields.");return}
const msgs=store.get("messages",[]);
msgs.push({name:v("ct-name"),email:v("ct-email"),topic:$("#ct-topic").value,msg:v("ct-msg"),at:Date.now()});
store.set("messages",msgs);
toast("Message sent — we reply within two working days.");e.target.reset()}}

function pageFaq(){
mount("faq.html",'<section class="sec"><div class="wrap" style="max-width:860px">'+
secHead("Help","Frequently asked questions","Tickets, booking, refunds, the fan club and how the music plays. Still stuck? <a href=\"contact.html\">Contact the team</a>.")+
'<div style="margin-top:24px">'+FAQS.map((f,i)=>
'<div class="faq'+(i===0?" open":"")+'"><button data-act="faq">'+esc(f[0])+"<span>▾</span></button>"+
'<div class="ans">'+esc(f[1])+"</div></div>").join("")+"</div></div></section>")}

/* ---------------- auth pages ---------------- */
function pageLogin(){
if(me()){location.href="dashboard.html";return}
mount("login.html",'<section class="sec"><div class="wrap"><form id="lform" class="formcard" novalidate>'+
'<p class="kick">Welcome back</p><h2>Log in</h2>'+
'<div class="field" id="f-le"><label for="li-email">Email</label><input id="li-email" type="email" autocomplete="email">'+
'<p class="err">Please enter a valid email.</p></div>'+
'<div class="field" id="f-lp"><label for="li-pw">Password</label><input id="li-pw" type="password" autocomplete="current-password">'+
'<p class="err">Enter your password.</p></div>'+
'<button class="btn mint" type="submit" style="width:100%;justify-content:center">Log in</button>'+
'<p style="margin-top:14px;color:var(--mut)">New here? <a href="signup.html">Create an account</a> · '+
'<a href="forgot.html">Forgot password?</a></p></form></div></section>');
$("#lform").onsubmit=async e=>{e.preventDefault();
const em=$("#li-email").value.trim().toLowerCase(),pw=$("#li-pw").value;
$("#f-le").classList.toggle("bad",!emailOk(em));
$("#f-lp").classList.toggle("bad",!pw);
if(!emailOk(em)||!pw)return;
const u=users().find(x=>x.email===em);
if(!u){toast("No account with that email yet — create one first.");return}
if(await hashPw(pw,u.salt)!==u.hash){toast("That password does not match. Try again or reset it.");return}
store.set("session",em);toast("Welcome back, "+firstName(u)+"!");
setTimeout(()=>location.href="dashboard.html",500)}}
function pageSignup(){
if(me()){location.href="dashboard.html";return}
mount("signup.html",'<section class="sec"><div class="wrap"><form id="sform" class="formcard" novalidate>'+
'<p class="kick">Join the Pulse Club</p><h2>Create account</h2>'+
'<div class="field" id="f-sn"><label for="su-name">Full name</label><input id="su-name" autocomplete="name">'+
'<p class="err">Please tell us your name.</p></div>'+
'<div class="field" id="f-se"><label for="su-email">Email</label><input id="su-email" type="email" autocomplete="email">'+
'<p class="err">Please enter a valid email.</p></div>'+
'<div class="field"><label for="su-city">Your city (for gig alerts)</label><select id="su-city">'+
["Dhaka","Chattogram","Sylhet","Khulna","Rajshahi","Barishal","Cox's Bazar","Kolkata","Dubai","Kuala Lumpur","London","Other"].map(c=>"<option>"+c+"</option>").join("")+"</select></div>"+
'<div class="field" id="f-sp"><label for="su-pw">Password (8+ characters)</label><input id="su-pw" type="password" autocomplete="new-password">'+
'<p class="err">Use at least 8 characters.</p></div>'+
'<div class="field" id="f-sp2"><label for="su-pw2">Repeat password</label><input id="su-pw2" type="password" autocomplete="new-password">'+
'<p class="err">Passwords do not match.</p></div>'+
'<button class="btn mint" type="submit" style="width:100%;justify-content:center">Create account</button>'+
'<p style="margin-top:14px;color:var(--mut)">Already a member? <a href="login.html">Log in</a></p>'+
"</form></div></section>");
$("#sform").onsubmit=async e=>{e.preventDefault();
const name=$("#su-name").value.trim(),em=$("#su-email").value.trim().toLowerCase(),
pw=$("#su-pw").value,pw2=$("#su-pw2").value;let ok=true;
const mark=(fid,bad)=>{$("#"+fid).classList.toggle("bad",bad);if(bad)ok=false};
mark("f-sn",name.length<2);mark("f-se",!emailOk(em));
mark("f-sp",pw.length<8);mark("f-sp2",pw!==pw2);
if(!ok)return;
if(users().some(x=>x.email===em)){toast("That email already has an account — log in instead.");return}
const salt=Math.random().toString(36).slice(2,12);
saveUser({name,email:em,city:$("#su-city").value,salt,hash:await hashPw(pw,salt),joined:Date.now()});
store.set("session",em);
const fans=store.get("fans",[]);fans.push({email:em,city:$("#su-city").value,at:Date.now()});
store.set("fans",fans);
toast("Account created — welcome to the Pulse Club, "+name.split(" ")[0]+"!");
setTimeout(()=>location.href="dashboard.html",600)}}
function pageForgot(){
mount("forgot.html",'<section class="sec"><div class="wrap"><form id="ff" class="formcard" novalidate>'+
'<p class="kick">Password help</p><h2>Reset password</h2>'+
'<p class="lead" style="margin-bottom:16px">Enter your account email and choose a new password. For your security we will ask you to confirm the email belongs to an account on this device.</p>'+
'<div class="field" id="f-fe"><label for="fo-email">Email</label><input id="fo-email" type="email" autocomplete="email">'+
'<p class="err">Please enter a valid email.</p></div>'+
'<div class="field" id="f-fp"><label for="fo-pw">New password (8+ characters)</label><input id="fo-pw" type="password" autocomplete="new-password">'+
'<p class="err">Use at least 8 characters.</p></div>'+
'<button class="btn mint" type="submit" style="width:100%;justify-content:center">Set new password</button>'+
'<p style="margin-top:14px;color:var(--mut)">Remembered it? <a href="login.html">Log in</a></p>'+
"</form></div></section>");
$("#ff").onsubmit=async e=>{e.preventDefault();
const em=$("#fo-email").value.trim().toLowerCase(),pw=$("#fo-pw").value;
$("#f-fe").classList.toggle("bad",!emailOk(em));
$("#f-fp").classList.toggle("bad",pw.length<8);
if(!emailOk(em)||pw.length<8)return;
const u=users().find(x=>x.email===em);
if(!u){toast("No account with that email on this device.");return}
u.salt=Math.random().toString(36).slice(2,12);u.hash=await hashPw(pw,u.salt);saveUser(u);
toast("Password updated — log in with your new password.");
setTimeout(()=>location.href="login.html",700)}}

/* ---------------- dashboard ---------------- */
function pageDashboard(){
const u=me();
if(!u){mount("dashboard.html",'<section class="sec"><div class="wrap"><div class="empty card">'+
'<div class="big">🔐</div><h2>Log in to your dashboard</h2>'+
'<p style="margin:10px 0 18px">Tickets, orders, saved tracks, playlists and booking inquiries live here.</p>'+
'<div class="row" style="justify-content:center"><a class="btn mint" href="login.html">Log in</a>'+
'<a class="btn ghost" href="signup.html">Create account</a></div></div></div></section>');return}
const orders=store.get("orders",[]);
const tickets=orders.flatMap(o=>o.items.filter(x=>x.type==="ticket").map(x=>({...x,ref:o.ref})));
const downloads=orders.flatMap(o=>o.items.filter(x=>x.type==="track"));
const saved=store.get("saved",[]).map(trackById).filter(Boolean);
const pls=store.get("playlists",[]);
const inqs=store.get("inquiries",[]);
const fc=store.get("fanclub",null);
mount("dashboard.html",'<section class="sec"><div class="wrap">'+
'<div class="spread"><div><p class="kick">My account</p><h2>Hi, '+esc(firstName(u))+"</h2>"+
'<p class="lead">'+esc(u.email)+" · "+esc(u.city||"Dhaka")+" · Member since "+
new Date(u.joined||Date.now()).toLocaleDateString("en-GB",{month:"long",year:"numeric"})+"</p></div>"+
'<div class="row"><button class="btn ghost" data-act="export-csv">⬇ Export orders & tickets (CSV)</button>'+
'<button class="btn ghost" data-act="logout">Log out</button></div></div>'+
'<div class="stats">'+[[tickets.reduce((a,t)=>a+t.qty,0),"Tickets"],[orders.length,"Orders"],
[saved.length,"Saved tracks"],[fc?fc.tier:"Free","Fan-club tier"]].map(s=>
'<div class="stat"><b>'+s[0]+"</b><span>"+s[1]+"</span></div>").join("")+"</div>"+
"<h2 style='margin-top:44px'>My tickets</h2>"+
(tickets.length?'<div style="overflow-x:auto;margin-top:14px"><table><tr><th>Show</th><th>Details</th><th>Qty</th><th>Reference</th></tr>'+
tickets.map(t=>"<tr><td><b>"+esc(t.name)+"</b></td><td>"+esc(t.meta||"")+"</td><td>"+t.qty+"</td><td>"+t.ref+"</td></tr>").join("")+"</table></div>"
:'<p class="notice" style="margin-top:14px">No tickets yet — <a href="tour.html">see upcoming shows</a>.</p>')+
"<h2 style='margin-top:44px'>Orders</h2>"+
(orders.length?'<div style="overflow-x:auto;margin-top:14px"><table><tr><th>Reference</th><th>Date</th><th>Items</th><th>Paid</th><th>Status</th></tr>'+
orders.map(o=>"<tr><td><b>"+o.ref+"</b></td><td>"+new Date(o.at).toLocaleDateString("en-GB")+"</td><td>"+
o.items.map(x=>esc(x.name)+" ×"+x.qty).join("<br>")+"</td><td>"+taka(o.total)+"</td><td>"+o.status+"</td></tr>").join("")+"</table></div>"
:'<p class="notice" style="margin-top:14px">No orders yet — <a href="merch.html">visit the merch store</a>.</p>')+
(downloads.length?"<h2 style='margin-top:44px'>My downloads</h2><div class='grid g4' style='margin-top:16px'>"+
[...new Map(downloads.map(d=>[d.id,d])).values()].map(d=>{const t=trackById(d.id);
return t?trackCard(t):""}).join("")+"</div>":"")+
"<h2 style='margin-top:44px'>Saved tracks</h2>"+
(saved.length?'<div class="grid g4" style="margin-top:16px">'+saved.map(trackCard).join("")+"</div>"
:'<p class="notice" style="margin-top:14px">Nothing saved yet — tap ♡ Save on any <a href="music.html">release</a>.</p>')+
"<h2 style='margin-top:44px'>My playlists</h2>"+
(pls.length?'<div class="grid g3" style="margin-top:16px">'+pls.map((p,i)=>
'<article class="card"><div class="pad"><h3>'+esc(p.name)+'</h3><p class="meta">'+p.tracks.length+" tracks</p>"+
'<div class="row" style="margin-top:12px"><button class="btn sm mint" data-act="play-playlist" data-i="'+i+'">▶ Play</button>'+
'<button class="btn sm ghost" data-act="del-playlist" data-i="'+i+'">Delete</button></div></div></article>').join("")+"</div>"
:'<p class="notice" style="margin-top:14px">No playlists yet — open any track and choose “Add to playlist”.</p>')+
"<h2 style='margin-top:44px'>Booking inquiries</h2>"+
(inqs.length?'<div style="overflow-x:auto;margin-top:14px"><table><tr><th>Reference</th><th>Event</th><th>Date</th><th>Venue</th><th>Budget</th><th>Status</th></tr>'+
inqs.map(q=>"<tr><td><b>"+q.ref+"</b></td><td>"+esc(q.type)+"</td><td>"+fmtDate(q.date)+"</td><td>"+esc(q.venue)+
"</td><td>"+taka(q.budget)+"</td><td>"+esc(q.status)+"</td></tr>").join("")+"</table></div>"
:'<p class="notice" style="margin-top:14px">No inquiries yet — <a href="booking.html">plan an event</a>.</p>')+
"<h2 style='margin-top:44px'>Fan club</h2>"+
'<p class="notice" style="margin-top:14px">'+(fc?"You are on the <b>"+esc(fc.tier)+"</b> tier since "+
new Date(fc.since).toLocaleDateString("en-GB")+'. <a href="fanclub.html">View benefits or change tier</a>.'
:'You are on the Free tier. <a href="fanclub.html">Upgrade for early tickets and members-only mixes</a>.')+"</p>"+
"<h2 style='margin-top:44px'>Profile</h2>"+
'<form id="prof" class="formcard" style="margin:16px 0 0;max-width:560px" novalidate>'+
'<div class="field" id="f-pn"><label for="pr-name">Full name</label><input id="pr-name" value="'+esc(u.name)+'">'+
'<p class="err">Please tell us your name.</p></div>'+
'<div class="field"><label for="pr-city">City</label><select id="pr-city">'+
["Dhaka","Chattogram","Sylhet","Khulna","Rajshahi","Barishal","Cox's Bazar","Kolkata","Dubai","Kuala Lumpur","London","Other"]
.map(c=>'<option'+(u.city===c?" selected":"")+">"+c+"</option>").join("")+"</select></div>"+
'<button class="btn" type="submit">Save profile</button></form>'+
"</div></section>");
$("#prof").onsubmit=e=>{e.preventDefault();
const name=$("#pr-name").value.trim();
$("#f-pn").classList.toggle("bad",name.length<2);if(name.length<2)return;
u.name=name;u.city=$("#pr-city").value;saveUser(u);
toast("Profile saved.");setTimeout(()=>location.reload(),600)}}

function page404(){
mount("",'<section class="sec"><div class="wrap"><div class="empty card">'+
'<div class="big">🎚️</div><h1 style="font-size:3.4rem">404 — Off the tracklist</h1>'+
'<p style="margin:12px 0 20px">That page is not in the set. The music, tour dates and merch are all one click away.</p>'+
'<div class="row" style="justify-content:center"><a class="btn mint" href="index.html">Home</a>'+
'<a class="btn ghost" href="music.html">Music</a><a class="btn ghost" href="tour.html">Tour</a></div>'+
"</div></div></section>")}

/* ---------------- global actions ---------------- */
document.addEventListener("click",e=>{
const el=e.target.closest("[data-act]");if(!el)return;
const act=el.dataset.act,id=el.dataset.id;
if(act==="play-track")playTrack(id);
else if(act==="play-mix")playMix(id);
else if(act==="queue-track"){Player.enqueue({kind:"track",id})}
else if(act==="queue-mix"){Player.enqueue({kind:"mix",id})}
else if(act==="toggle")Player.toggle();
else if(act==="next")Player.next();
else if(act==="prev")Player.prev();
else if(act==="queue"){$("#queuepanel").classList.toggle("open");paintQueue()}
else if(act==="qgo")Player.go(+el.dataset.i);
else if(act==="qdel"){const i=+el.dataset.i;Player.queue.splice(i,1);
if(i<Player.idx)Player.idx--;Player.persist();renderPlayer();paintQueue()}
else if(act==="qclear"){Player.pause();Player.queue=[];Player.idx=0;Player.elapsedBase=0;
Player.persist();renderPlayer();toast("Queue cleared")}
else if(act==="save-track"){let s=store.get("saved",[]);
if(s.includes(id)){s=s.filter(x=>x!==id);toast("Removed from saved tracks")}
else{s.push(id);toast("Saved — find it in your dashboard")}
store.set("saved",s);setTimeout(()=>location.reload(),450)}
else if(act==="like-track"){let s=store.get("liked",[]);
if(s.includes(id)){s=s.filter(x=>x!==id);toast("Like removed")}
else{s.push(id);toast("Liked ♥ — NovaPulse appreciates it")}
store.set("liked",s);setTimeout(()=>location.reload(),450)}
else if(act==="buy-track"){const t=trackById(id);
addToCart({type:"track",id,name:t.title+" (download)",price:t.price,meta:t.genre+" · WAV + MP3"})}
else if(act==="tq"){const g=gigById(id),b=$("#tq-"+id);
let n=+b.textContent+ +el.dataset.d;n=Math.max(1,Math.min(10,seatsLeft(g),n));b.textContent=n}
else if(act==="buy-ticket"){const g=gigById(id);const n=+($("#tq-"+id)||{textContent:2}).textContent;
addToCart({type:"ticket",id,name:g.title,price:g.price,qty:n,
meta:fmtDate(g.date)+" · "+g.venue+", "+g.city});
setTimeout(()=>location.href="checkout.html",650)}
else if(act==="waitlist"){const g=gigById(id);const w=store.get("waitlist",[]);
if(!w.includes(id))w.push(id);store.set("waitlist",w);
toast("You are on the waitlist for "+g.title+" — we will email you if tickets free up.")}
else if(act==="size"){const wrap=el.closest("[data-sizes]");
wrap.querySelectorAll(".sizebtn").forEach(b=>b.classList.remove("sel"));el.classList.add("sel")}
else if(act==="buy-merch"){const m=merchById(id);
const sel=document.querySelector('[data-sizes="'+id+'"] .sizebtn.sel');
const size=sel?sel.dataset.size:m.sizes[0];
addToCart({type:"merch",id,name:m.name,price:m.price,meta:"Size: "+size})}
else if(act==="cart-qty"){const c=cart();const x=c.find(y=>y.key===el.dataset.key);
if(x){x.qty+= +el.dataset.d;if(x.qty<1)c.splice(c.indexOf(x),1);setCart(c);
if(window._drawCart)window._drawCart()}}
else if(act==="cart-del"){setCart(cart().filter(y=>y.key!==el.dataset.key));
if(window._drawCart)window._drawCart();toast("Removed from cart")}
else if(act==="pick-package"){const sel=$("#iq-type");if(sel)sel.value=el.dataset.name;
const f=$("#inqform");if(f)f.scrollIntoView({behavior:"smooth"});
toast(el.dataset.name+" selected — tell us about your event below.")}
else if(act==="join-tier"){const name=el.dataset.name,price=+el.dataset.price;
if(!price){store.set("fanclub",{tier:"Free",since:Date.now()});
toast("Welcome to the Pulse Club (Free) — city alerts are on.");setTimeout(()=>location.reload(),700)}
else{addToCart({type:"tier",id:"tier-"+name.toLowerCase(),name:"Fan Club — "+name,
price,meta:"Monthly membership, cancel anytime"});
setTimeout(()=>location.href="checkout.html",650)}}
else if(act==="copy"){const txt=(window._bios||{})[el.dataset.copy]||"";
if(navigator.clipboard)navigator.clipboard.writeText(txt).then(()=>toast("Bio copied to clipboard."));
else toast("Copy is not available in this browser — select the text manually.")}
else if(act==="faq"){el.closest(".faq").classList.toggle("open")}
else if(act==="logout"){store.set("session",null);toast("Logged out. See you at the next show.");
setTimeout(()=>location.href="index.html",600)}
else if(act==="play-playlist"){const p=store.get("playlists",[])[+el.dataset.i];
if(p&&p.tracks.length)Player.playQueue(p.tracks.map(t=>({kind:"track",id:t})),0)}
else if(act==="del-playlist"){const pls=store.get("playlists",[]);
pls.splice(+el.dataset.i,1);store.set("playlists",pls);toast("Playlist deleted");
setTimeout(()=>location.reload(),500)}
else if(act==="export-csv"){const orders=store.get("orders",[]);
let csv="reference,date,item,details,qty,amount_bdt,status\n";
orders.forEach(o=>o.items.forEach(x=>{csv+=[o.ref,new Date(o.at).toISOString().slice(0,10),
'"'+x.name.replace(/"/g,'""')+'"','"'+(x.meta||"").replace(/"/g,'""')+'"',x.qty,x.price*x.qty,o.status].join(",")+"\n"}));
const a=document.createElement("a");
a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));
a.download="novapulse-orders-tickets.csv";a.click();URL.revokeObjectURL(a.href);
toast("CSV exported — orders and tickets included.")}});

/* ---------------- boot ---------------- */
if(store.get("theme","dark")==="light")document.documentElement.setAttribute("data-theme","light");
const PAGES={"index.html":pageIndex,"music.html":pageMusic,"track.html":pageTrack,
"mixes.html":pageMixes,"tour.html":pageTour,"booking.html":pageBooking,"merch.html":pageMerch,
"checkout.html":pageCheckout,"press.html":pagePress,"gallery.html":pageGallery,
"fanclub.html":pageFanclub,"about.html":pageAbout,"contact.html":pageContact,"faq.html":pageFaq,
"login.html":pageLogin,"signup.html":pageSignup,"forgot.html":pageForgot,
"dashboard.html":pageDashboard,"404.html":page404};
const page=document.body.dataset.page||"index.html";
(PAGES[page]||page404)();
