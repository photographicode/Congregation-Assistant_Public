import{y as n}from"./index-D3bZktsQ.js";/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x=n("FileUp",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M12 12v6",key:"3ahymv"}],["path",{d:"m15 15-3-3-3 3",key:"15xj92"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b=n("LayoutDashboard",[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1",key:"10lvy0"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1",key:"16une8"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1",key:"1hutg5"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1",key:"ldoo1y"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g=n("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]]),i=1024,h=i*i,c=5,l={each:c*h},d=4096,s=32768,y=t=>/\.([a-z]+)$/i.exec(t)?.[1]?.toLowerCase(),u=t=>`${(t/h).toFixed(1)} MB`;function f(t,e){return y(t)!=="kml"?`${t}: only a .kml file can be attached.`:e.length?e.length>l.each?`${t} is ${u(e.length)}. The file must be 5 MB or smaller.`:new TextDecoder("latin1").decode(e.subarray(0,d)).toLowerCase().includes("<kml")?"":`${t} is not a KML file.`:`${t} is empty.`}function m(t){let e="";for(let a=0;a<t.length;a+=s)e+=String.fromCharCode(...t.subarray(a,a+s));return btoa(e)}function w(t){const e=atob(t.replace(/\s/g,"")),a=new Uint8Array(e.length);for(let r=0;r<e.length;r++)a[r]=e.charCodeAt(r);return a}async function k(t){const e=new Uint8Array(await t.arrayBuffer()),a=f(t.name,e);if(a)throw Error(a);return{name:t.name,size:e.length,data:m(e)}}const o=t=>t.startsWith("auto-draft"),B=t=>[...t].sort((e,a)=>Number(o(a.name))-Number(o(e.name))),L=t=>o(t)?"Automatic draft (open this one)":t,M=t=>!t.length||t.some(e=>o(e.name))?"":"The automatic draft is on its way. It appears here within about 15 minutes and you are emailed; if it fails, the email says why.";export{x as F,i as K,b as L,g as U,M as a,w as b,B as d,L as f,k as r};
