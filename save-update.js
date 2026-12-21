// Only migrate known published scripts. Keep the engine's strict checks enabled.
(() => {
  const projectId = "iskatel-ognya-72";
  if (window.STORY?.meta?.projectId !== projectId || location.search) return;
  const key = VN_AUTOSAVE_STORAGE.buildStorageKey(null, projectId, "");
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return;
    const slot = JSON.parse(raw);
    const versions = [
      {hashHex:"ab5507d7", textLength:60933, revision:"7795303"},
      {hashHex:"f730308b", textLength:66030, revision:"4f146d0"},
      {hashHex:"47890a81", textLength:66095, revision:"2e3dbb8"}
    ];
    const previous=versions.find(v=>v.hashHex===slot.hashHex && v.textLength===slot.textLength);
    if(!previous)return;
    const check = VN_AUTOSAVE_PAYLOAD.validatePayload(slot, {
      projectId, novelId:"", requiredFingerprint: previous, loadsafe:true,
      getSceneActionCount:id => STORY.scenes.find(s=>s.id===id)?.actions.length
    });
    if (!check.valid) return;
    // The old letter had three lines. Re-enter at the new letter selection.
    if (previous.revision==="7795303" && slot.sceneId==="s52") slot.actionIndex=3;
    // At the cut replay the new bg first. Later checkpoints move forward one action.
    const cut={s1:11,s2:8,s3:8}[slot.sceneId];
    if (previous.revision!=="2e3dbb8" && Number.isInteger(cut) && Number(slot.actionIndex)>cut) slot.actionIndex=Number(slot.actionIndex)+1;
    slot.vars = {...STORY.vars,...slot.vars};
    const current = VN_AUTOSAVE_PAYLOAD.computeTextFingerprint(STORY_TEXT);
    slot.hashHex=current.hashHex;
    slot.textLength=current.textLength;
    localStorage.setItem(key+":"+previous.revision,raw);
    localStorage.setItem(key,JSON.stringify(slot));
  } catch (error) {
    console.warn("Не удалось перенести сохранение",error);
  }
})();
