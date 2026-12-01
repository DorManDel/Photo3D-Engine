/** Viewport-first layout adapter. Moves existing nodes, never duplicates inference or export. */
export const SNAP_POINTS=Object.freeze([33,50,67,75]);
export function nearestSnap(value){return SNAP_POINTS.reduce((best,n)=>Math.abs(n-value)<Math.abs(best-value)?n:best,33);}
export function setupMobileStudio(){
  const $=id=>document.getElementById(id),root=$("view-reconstruction");
  const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n;};
  const button=(text,action)=>{const b=el("button","ms-button",text);b.type="button";b.addEventListener("click",action);return b;};
  const css=el("link");css.rel="stylesheet";css.href=new URL("./mobile-studio.css",import.meta.url).href;document.head.append(css);
  const oldGrid=root.querySelector(".studio-grid"),capture=oldGrid.children[0],providers=oldGrid.children[1];
  const baseline=root.querySelector(".live-baseline"),research=root.querySelector(".research-import"),process=root.querySelector(".studio-process");
  const result=$("baseline-result"),viewer=$("baseline-viewer"),viewControls=root.querySelector(".baseline-views"),report=root.querySelector(".baseline-report");
  const actions=baseline.querySelector(".studio-actions"),progress=baseline.querySelector(".pipeline-progress"),status=$("baseline-status");
  const shell=el("div","ms-shell"),viewport=el("section","ms-viewport"),bar=el("div","ms-bar");
  viewport.setAttribute("aria-label","Reconstruction viewport");
  const brand=el("div","ms-brand","Reconstruction");const chip=el("span","ms-chip","2.5D · Front only");brand.append(chip);
  const sizes=el("div","ms-sizes");sizes.setAttribute("aria-label","Viewport height");
  let split=33,full=false,drag=null,currentTab="capture",mode="surface";
  const sizeButtons=SNAP_POINTS.map(n=>button(n+"%",()=>setSplit(n)));
  sizes.append(...sizeButtons);
  const fullBtn=button("Expand",()=>setFull(!full));
  bar.append(brand,sizes,fullBtn);viewport.append(bar);
  const stage=el("div","ms-stage"),empty=el("div","ms-empty","Choose a front portrait below, then Generate.");
  stage.append(viewer,empty);viewport.append(stage);
  const overlay=el("div","ms-overlay"),quick=el("div","ms-quick");
  const overlayBtn=button("Debug",()=>{overlay.hidden=!overlay.hidden;overlayBtn.setAttribute("aria-expanded",String(!overlay.hidden));});
  overlayBtn.setAttribute("aria-expanded","false");
  const resetView=button("Reset view",()=>{for(const [id,val] of [["baseline-yaw","0"],["baseline-pitch","0"],["baseline-zoom","1"]]){$(id).value=val;} $("baseline-yaw").dispatchEvent(new Event("input"));});
  quick.append(overlayBtn,resetView);stage.append(quick,overlay);overlay.hidden=true;
  const modePanel=el("div","ms-modes"),overlayModes=el("div","ms-modes"),debugStatus=el("p","ms-debug-status","No geometry selected.");
  debugStatus.id="ms-debug-status";debugStatus.setAttribute("aria-live","polite");
  const overlayStatus=el("p","ms-debug-status","No geometry selected.");
  overlayStatus.id="ms-overlay-status";
  const modes=[["surface","Surface"],["wire","Wire"],["provenance","Source"],["error","Error"]];
  const modeButtons=[];
  function setMode(next){mode=next;for(const b of modeButtons)b.setAttribute("aria-pressed",String(b.dataset.mode===mode));root.dispatchEvent(new CustomEvent("photo3d:debug-mode",{detail:mode}));}
  for(const group of [modePanel,overlayModes])for(const [id,label] of modes){const b=button(label,()=>setMode(id));b.dataset.mode=id;modeButtons.push(b);group.append(b);}
  overlay.append(overlayModes,overlayStatus);
  const handle=el("div","ms-handle");handle.tabIndex=0;handle.setAttribute("role","separator");handle.setAttribute("aria-orientation","horizontal");handle.setAttribute("aria-label","Resize viewport");handle.setAttribute("aria-valuemin","33");handle.setAttribute("aria-valuemax","75");
  const lower=el("section","ms-lower"),nav=el("nav","ms-tabs"),body=el("div","ms-body"),panels=new Map();
  nav.setAttribute("aria-label","Reconstruction tools");
  const names=[["capture","Capture"],["view","View"],["debug","Debug"],["export","Export"],["research","Research"]];
  const tabButtons=names.map(([id,label])=>{const b=button(label,()=>selectTab(id));b.dataset.tab=id;b.setAttribute("aria-controls","ms-panel-"+id);const panel=el("section","ms-panel");panel.id="ms-panel-"+id;panels.set(id,panel);body.append(panel);return b;});
  nav.append(...tabButtons);lower.append(nav,body);shell.append(viewport,handle,lower);
  const capturePanel=panels.get("capture"),viewPanel=panels.get("view"),debugPanel=panels.get("debug"),exportPanel=panels.get("export"),researchPanel=panels.get("research");
  const front=capture.querySelector('[for="capture-front"]'),extras=el("details","ms-extra"),summary=el("summary",null,"Optional reference views · not fused");
  const grid=capture.querySelector(".capture-grid");extras.append(summary,grid);capture.insertBefore(front,extras.parentNode===capture?extras:capture.querySelector(".capture-options"));capture.insertBefore(extras,capture.querySelector(".capture-options"));
  capture.querySelector(".studio-card-top h3").textContent="Front portrait";
  const generate=$("run-baseline"),download=$("download-baseline-glb"),reset=$("reset-baseline");
  generate.textContent="Generate face mesh";download.textContent="Export GLB";
  const primary=el("div","ms-actions");primary.append(generate,reset);capturePanel.append(primary,status,capture);
  viewPanel.append(viewControls,el("p","ms-note","Drag to orbit · pinch or wheel to zoom. The back of the head is not reconstructed."));
  debugPanel.append(modePanel,debugStatus,el("p","ms-note","Tap a real triangle to inspect its index and vertices. Source-supported texture ≠ measured 3D depth. Missing surfaces are not generated."),progress,report);
  exportPanel.append(download,el("p","ms-note","GLB contains original photo texture and an open 2.5D face. Keep it private. No rig."));
  researchPanel.append(providers,research,process);
  // Retain the original result node as the controller's readiness sentinel, but keep the viewer always visible.
  result.hidden=true;result.classList.add("ms-result-sentinel");root.replaceChildren(shell,result);
  function selectTab(id){currentTab=id;for(const [name,p] of panels)p.hidden=name!==id;for(const b of tabButtons)b.setAttribute("aria-pressed",String(b.dataset.tab===id));body.scrollTop=0;}
  function renderSplit(n){shell.style.setProperty("--ms-split",n+"%");handle.setAttribute("aria-valuenow",String(Math.round(n)));}
  function setSplit(n){split=nearestSnap(n);setFull(false);renderSplit(split);for(const [i,b] of sizeButtons.entries())b.setAttribute("aria-pressed",String(SNAP_POINTS[i]===split));}
  function setFull(value){full=value;shell.classList.toggle("ms-full",full);fullBtn.textContent=full?"Exit full":"Expand";fullBtn.setAttribute("aria-pressed",String(full));lower.inert=full;handle.tabIndex=full?-1:0;}
  handle.addEventListener("pointerdown",e=>{if(e.button!==0)return;drag=e.pointerId;handle.setPointerCapture(e.pointerId);e.preventDefault();});
  handle.addEventListener("pointermove",e=>{if(drag!==e.pointerId)return;const r=shell.getBoundingClientRect();renderSplit(Math.max(25,Math.min(80,(e.clientY-r.top)/r.height*100)));});
  const end=e=>{if(drag!==e.pointerId)return;drag=null;const r=shell.getBoundingClientRect();setSplit((e.clientY-r.top)/r.height*100);};
  handle.addEventListener("pointerup",end);handle.addEventListener("pointercancel",()=>{drag=null;setSplit(split);});handle.addEventListener("lostpointercapture",()=>{if(drag!==null){drag=null;setSplit(split);}});
  handle.addEventListener("keydown",e=>{if(!["ArrowUp","ArrowDown","Home","End"].includes(e.key))return;e.preventDefault();const i=SNAP_POINTS.indexOf(split);setSplit(e.key==="Home"?33:e.key==="End"?75:SNAP_POINTS[Math.max(0,Math.min(3,i+(e.key==="ArrowUp"?-1:1)))]);});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!root.hidden&&full)setFull(false);});
  const observer=new MutationObserver(()=>{document.body.classList.toggle("ms-active",!root.hidden);if(root.hidden)setFull(false);});
  observer.observe(root,{attributes:true,attributeFilter:["hidden"]});
  const resultObserver=new MutationObserver(()=>{empty.hidden=!result.hidden;});
  resultObserver.observe(result,{attributes:true,attributeFilter:["hidden"]});
  document.body.classList.toggle("ms-active",!root.hidden);setSplit(33);selectTab("capture");setMode("surface");
  return {status:()=>({split,full,tab:currentTab,mode})};
}
