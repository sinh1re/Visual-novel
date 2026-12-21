// Only migrate the preceding published script. Keep the engine's strict checks enabled.
(() => {
  const projectId = "iskatel-ognya-72";
  if (window.STORY?.meta?.projectId !== projectId || location.search) return;
  const key = VN_AUTOSAVE_STORAGE.buildStorageKey(null, projectId, "");
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return;
    const slot = JSON.parse(raw);
    const previous = {hashHex:"ab5507d7", textLength:60933};
    const check = VN_AUTOSAVE_PAYLOAD.validatePayload(slot, {
      projectId, novelId:"", requiredFingerprint: previous, loadsafe:true,
      getSceneActionCount:id => STORY.scenes.find(s=>s.id===id)?.actions.length
    });
    if (!check.valid) return;
    // The old letter had three lines. Re-enter at the new letter selection.
    if (slot.sceneId === "s52") slot.actionIndex = 3;
    slot.vars = {...STORY.vars,...slot.vars};
    const current = VN_AUTOSAVE_PAYLOAD.computeTextFingerprint(STORY_TEXT);
    slot.hashHex=current.hashHex;
    slot.textLength=current.textLength;
    localStorage.setItem(key+":7795303",raw);
    localStorage.setItem(key,JSON.stringify(slot));
  } catch (error) {
    console.warn("Не удалось перенести сохранение",error);
  }
})();
