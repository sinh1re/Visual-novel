(function () {
  "use strict";

  const stage = document.getElementById("novelWindow");
  const original = document.getElementById("charLayer");
  const dialog = document.getElementById("dialog");
  const choices = document.getElementById("choices");
  const name = document.getElementById("nameBox");
  const text = document.getElementById("textBox");
  const topbar = stage.querySelector(".topbar");
  const hero = "kairen";
  const monsters = new Set(["tumannitsa", "palach", "vulture"]);
  let frame = 0;
  let definitions;

  // The actual PNG bounds keep transparent margins from shrinking or jumping between poses.
  const bounds = window.FIRE_SEEKER_SPRITE_BOUNDS;
  const layer = document.createElement("div");
  layer.className = "portrait-layer";
  layer.setAttribute("aria-hidden", "true");
  const slots = [0, 1].map(() => {
    const slot = document.createElement("div");
    const image = document.createElement("img");
    slot.className = "portrait-slot";
    slot.hidden = true;
    image.alt = "";
    image.draggable = false;
    slot.append(image);
    layer.append(slot);
    return { slot, image };
  });
  stage.append(layer);
  stage.classList.add("release-portraits");

  function getDefinitions() {
    return window.STORY && window.STORY.assets && window.STORY.assets.characters;
  }

  function pathFor(id, emotion) {
    const character = definitions[id];
    if (!character) return "";
    return character.images[emotion] || character.images.neutral || "";
  }

  function getCast() {
    const current = original.dataset.charId;
    if (!current || !definitions[current]) return [];
    const src = Object.keys(bounds).find(path => original.src.endsWith(path));
    const actor = {id: current, src, pose: "neutral"};
    if (current === hero || monsters.has(current)) return [actor];
    return [{id: hero, pose: choices.classList.contains("hidden") ? "neutral" : "thoughtful"}, actor];
  }

  const background = document.getElementById("bgLayer");
  const lighting = {
    fire: ["gart_smithy", "prayer_furnace", "ash_hearth", "torna_workshop", "ancient_hall"],
    shade: ["misty_marsh", "ash_village", "ash_mountain_path", "forest_crossroads", "river_bank"],
    dim: ["catacombs_entrance", "side_catacombs", "ribbon_hall", "ash_storage"]
  };
  new MutationObserver(schedule).observe(background, {attributes:true, attributeFilter:["src"]});

  function render() {
    frame = 0;
    definitions = getDefinitions();
    if (!definitions) return;

    const stageRect = stage.getBoundingClientRect();
    const barRect = topbar.getBoundingClientRect();
    const controls = choices.classList.contains("hidden") ? dialog : choices;
    const controlsRect = controls.getBoundingClientRect();
    // Reserve the same space for narration and the three-button menu.
    const floor = stageRect.height - Math.min(stageRect.height * 0.46, stageRect.height <= 550 ? 168 : Math.min(280, Math.max(204, stageRect.width * 0.52)));
    const bottom = Math.min(floor, controlsRect.height ? controlsRect.top - stageRect.top : stageRect.height);
    const top = Math.max(0, barRect.bottom - stageRect.top);
    const available = Math.max(0, bottom - top);
    const cast = getCast();
    const place = background.src.split("/").pop().split(".")[0];
    layer.dataset.light = Object.keys(lighting).find(key => lighting[key].includes(place)) || "day";
    const solo = cast.length === 1;
    const portraitHeight = Math.min(available - 6, stageRect.width * (solo ? 1.24 : 1.02));
    const margin = Math.min(4, stageRect.width * 0.01);

    slots.forEach(({ slot, image }, index) => {
      const member = cast[index];
      const source = member && (member.src || pathFor(member.id, member.pose));
      const dims = bounds[source];
      if (!member || !dims || available < 30) {
        slot.hidden = true;
        return;
      }


      const [width, height, left, head, right, feet, headCenter] = dims;
      const bodyHeight = feet - head;
      const bodyWidth = right - left;

      const slotWidth = (solo ? stageRect.width : stageRect.width / 2) - margin * 2;
      const slotLeft = !solo && member.id !== hero ? stageRect.width / 2 + margin : margin;

      const ratio = member.id === "little_girl" ? 0.64 : 1;
      const scale = Math.min((portraitHeight - 4) * ratio / bodyHeight, slotWidth / bodyWidth);
      const visibleHeight = bodyHeight * scale + 4;
      const anchor = (left + right) / 2;
      const imageLeft = slotWidth / 2 - anchor * scale;

      slot.style.setProperty("--shadow-width", Math.min(slotWidth, bodyWidth * scale * 1.08) + "px");
      slot.style.setProperty("--shadow-height", Math.max(9, visibleHeight * .05) + "px");
      slot.style.left = `${slotLeft}px`;
      slot.style.width = `${slotWidth}px`;
      slot.style.top = `${bottom - visibleHeight}px`;
      slot.style.height = `${visibleHeight}px`;
      image.style.width = `${width * scale}px`;
      image.style.height = `${height * scale}px`;
      image.style.left = `${imageLeft}px`;
      image.style.top = `${2 - head * scale}px`;
      slot.dataset.character = member.id;
      slot.dataset.pose = member.pose;
      if (image.getAttribute("src") !== source) image.src = source;
      slot.hidden = false;
    });
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(render);
  }

  // The original engine still owns script progression, visual actions and save restoration.
  // The presentation reacts to its committed dialogue, choice and character state.
  const observer = new MutationObserver(schedule);
  observer.observe(original, { attributes: true, attributeFilter: ["class", "src", "data-char-id"] });
  observer.observe(name, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["class"] });
  observer.observe(text, { childList: true, subtree: true, characterData: true });
  observer.observe(choices, { attributes: true, attributeFilter: ["class"], childList: true });
  const resizeObserver = new ResizeObserver(schedule);
  [stage, topbar, dialog, choices].forEach(element => resizeObserver.observe(element));
  window.addEventListener("resize", schedule);
  schedule();
})();
