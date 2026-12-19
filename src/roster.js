// Fictional, original stylized game avatars. No official artist endorsement.
export const cast = {
  guci: {name:'Guci Man',title:'THE ICEMAN',scale:1.04,speed:4.9,force:1.09,color:'#52e8ff',move:'Ice Cold',style:'wave',skin:0x955c3e,jacket:0xe8e3d7,pants:0x18232f,trim:0x8fe9ff,hair:'fade',build:1.11,beard:true,chain:true,glasses:true,reach:1.02},
  jeezy: {name:'Jeezy',title:'SNOW SEASON',scale:1.06,speed:4.6,force:1.15,color:'#d2eaff',move:'Snowstorm',style:'quake',skin:0x70452f,jacket:0x171b23,pants:0x222527,trim:0xe1e7ef,hair:'cap',build:1.15,beard:true,chain:true,reach:1.04},
  ciara: {name:'Ciara',title:'THE MAIN EVENT',scale:0.98,speed:6.2,force:0.97,color:'#ff5995',move:'Level Up',style:'arc',skin:0xa56b4f,jacket:0x6d315b,pants:0x271526,trim:0xf8bddf,hair:'ponytail',build:0.84,female:true,chain:false,reach:1.1},
  ushr: {name:'Ushr',title:'SMOOTH OPERATOR',scale:0.98,speed:5.9,force:0.99,color:'#a9a3ff',move:'Confession',style:'rush',skin:0xa26b48,jacket:0x8e2638,pants:0x131319,trim:0xebb2b0,hair:'fade',build:0.96,beard:true,glasses:true,reach:0.98},
  youn: {name:'Youn Thug',title:'SLIME ENERGY',scale:1.04,speed:5.7,force:1.00,color:'#a7ff4f',move:'Slime Storm',style:'arc',skin:0x77503b,jacket:0x7b8c12,pants:0x161d17,trim:0xdefb54,hair:'locs',build:0.82,chain:true,reach:1.09},
  guna: {name:'Guna',title:'DRIP LORD',scale:1.0,speed:5.4,force:1.03,color:'#ffb647',move:'Drip Wave',style:'wave',skin:0x85563d,jacket:0xce9e46,pants:0x25221d,trim:0xffdc78,hair:'braids',build:1.01,glasses:true,chain:true,reach:1.02},
  nene: {name:'Nene',title:'VIP QUEEN',scale:1.04,speed:4.9,force:1.11,color:'#ffdc7c',move:'Royal Flush',style:'quake',skin:0x975e43,jacket:0xd6bd78,pants:0x3e2836,trim:0xffebad,hair:'bob',hairColor:0xc59b56,build:1.02,female:true,chain:true,reach:1.04},
  zay: {name:'Zaytoven',title:'THE PRODUCER',scale:0.99,speed:5.3,force:1.02,color:'#a67eff',move:'Bass Drop',style:'quake',skin:0x986842,jacket:0x423967,pants:0x171523,trim:0xb5a3ff,hair:'short',build:0.99,beard:true,glasses:true,reach:1},
  scrapi: {name:'Lil Scrapi',title:'THE HEAVY HITTER',scale:1.02,speed:4.8,force:1.14,color:'#ff6942',move:'Crunk Charge',style:'rush',skin:0x85583b,jacket:0x8c3625,pants:0x1d1a20,trim:0xff9e63,hair:'locs',build:1.16,beard:true,chain:true,reach:0.96},
  diamond: {name:'Diamond',title:'THE SHOWSTOPPER',scale:0.96,speed:6.1,force:0.96,color:'#f36aff',move:'Diamond Cut',style:'arc',skin:0x88563e,jacket:0x6c2c79,pants:0x23162b,trim:0xff8ce8,hair:'long',build:0.87,female:true,chain:true,reach:1.02},
};
export const roster = Object.keys(cast);
export const WIDTH = 1280;
export const ROUND = 60 * 60;
export const clamp = (n,min,max)=>Math.max(min,Math.min(n,max));
