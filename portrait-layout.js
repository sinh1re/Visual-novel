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

  // Each row follows the narration beats, then the outcomes in menu order.
  // A slash separates Kairen's pose from the other character's pose.
  // A colon changes the actor. A leading * requests a closer shot.
  const direction = {
    1: "n n/lira:h *q n/i q | t/gart:q a/i q",
    2: "n/t q/lira:t | t/m n/lira:h",
    3: "a/a e/t q/village_elder:s | t/h t/village_elder:t",
    4: "n/n n/t q/q | t/m n/lira:t",
    5: "n/t q/q *q | n/m q/a",
    6: "n/t q/h | t/h n/l",
    7: "n/p n/t q/n | t/h n",
    8: "n/t q/s | t/h q/i",
    9: "n/t q/q q | t/m q",
    10: "n/m q/t | n q",
    11: "n q *q | n q",
    12: "n/t q/h | t/h n",
    13: "n/p q/t | t/h n",
    14: "n/s q/t | t/h n/r",
    15: "n q *q q | n q",
    16: "n q *q | t n",
    17: "n/t q/q | t/m n",
    18: "n *q | q n",
    19: "q n *q | n q",
    20: "n/n n/t q/q | t/m q/q",
    21: "n/p q/t *q | t/q q/p",
    22: "tumannitsa:n q tumannitsa:b | tumannitsa:n tumannitsa:b",
    23: "n/r q/t | t/h n",
    24: "n/t q/p | t/h n",
    25: "n/q q/t | t/q q/n",
    26: "n/t q/p | t/m n",
    27: "q/a q/t | t/q q/mara:t",
    28: "n/m q/t | t/q n",
    29: "n/p q/t | t/h q",
    30: "n/t q/s | t/h q",
    31: "q/q n/t | t/m n",
    32: "n/s n/t q/n | t/h q/u",
    33: "n/t q/p n/h q | t/p n",
    34: "n/s q/t | t/h q/r",
    35: "n/n q/s n/t | t/r n/h",
    36: "q/q n/t | t/m n",
    37: "q/t *mara:h | a/a q/h",
    38: "n/t q/s | t/h n",
    39: "n/s q/t *q | n/h q/s",
    40: "n/q q/t *q | t/m q/mara:h",
    41: "*q q/a q/t | t/a q/h",
    42: "n/n q/q *q | t/m q",
    43: "n/t q/q | t/m n",
    44: "n/s q/t | q/s n/r n/h n/t",
    45: "t/s q/t q | n/r",
    46: "q/i *q q/s | q",
    47: "n/n q/d n/d q/d n/d | n/h q/d",
    48: "n/t q/r n/s | t/h n/r",
    49: "n/t q/s | n n/r",
    50: "vulture:n q vulture:b | vulture:n vulture:b",
    51: "n/r n/t q/s q | t/h n",
    52: "n/t q/s | n/r",
    53: "n/r q/t n/s | t/h n",
    54: "n/t q/r *q | t/h q",
    55: "n/t q/q *q | t/m q/q",
    56: "n/farran:t n/s q | n/farran:m q/farran:q",
    57: "n/t q/q n/t q | t/m n",
    58: "n/q q/t | t/m n",
    59: "n/t q/q | n q",
    60: "palach:n palach:b q | palach:n palach:b",
    61: "n/t q/q | t/m n",
    62: "n q/t *q | n/m q/q",
    63: "n/t q/q | t/m n",
    64: "n/t q/q *q | n/m q/q",
    65: "n/t q/s | t/h q/i",
    66: "q/n *q | t/a q/h",
    67: "q/q q/t | t/m n",
    68: "n/t n/m | t/m",
    69: "n/s q/t | n/h",
    70: "q/h q/t | q",
    71: "n/lira:h n/m q | n/m",
    E1: "n/m n/council_chairman:h l/m",
    E2: "n/h n/ash_thorn_resident:h l/l n/h",
    E3: "n/h n/gart:m n/h",
    E4: "*q q/council_chairman:s q/gart:q"
  };
  const poses = {n:"neutral",q:"thoughtful",e:"embarrassed",a:"angry",t:"talking",h:"happy",l:"laughing",p:"proud",m:"amused",s:"serious",i:"irritated",u:"surprised",r:"relaxed",d:"sad",b:"alert"};
  let cues;
  function buildCues() {
    cues = new Map();
    const actors = {};
    for (const scene of window.STORY.scenes) {
      const match = /^(?:s|x)(\d+)(?:_(\d+))?$/.exec(scene.id);
      const key = match ? match[1] : scene.id;
      if (!direction[key]) continue;
      const [beats, results] = direction[key].split(" | ");
      if (!scene.id.startsWith("x")) actors[key] = scene.actions.find(a=>a.charId)?.charId;
      const shots = match?.[2] == null ? beats.split(" ") : [results?.split(" ")[Number(match[2])]];
      scene.actions.filter(a=>a.type==="text").forEach((a,i)=>{
        const shot = shots[Math.min(i,shots.length-1)];
        if (!shot) return;
        const cast = shot.replace("*","").split("/").map((token,j)=>{
          const [id,code] = token.includes(":") ? token.split(":") : [j ? actors[key] : hero,token];
          const pose = id==="vesk" && code==="q" ? "neutral" : id==="palach" && code==="b" ? "active" : poses[code];
          return {id,pose,close:shot.startsWith("*")};
        });
        cues.set(a.text.trim(),cast);
      });
    }
  }

  function getCast() {
    if (!cues) buildCues();
    const cue = cues.get(text.textContent.trim());
    if (choices.classList.contains("hidden") && cue) return cue;
    const current = original.dataset.charId;
    if (!current || !definitions[current]) return [];
    const src = Object.keys(bounds).find(path => original.src.endsWith(path));
    const actor = {id: current, src, pose: "neutral"};
    if (current === hero || monsters.has(current)) return [actor];
    return [{id: hero, pose:"thoughtful"}, actor];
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
      const crop = member.close ? .61 : 1;
      const base = member.close ? controlsRect.top - stageRect.top + 16 : bottom;
      const heightLimit = member.close ? base - top - 8 : portraitHeight;
      const scale = Math.min((heightLimit - 4) * ratio / (bodyHeight * crop), slotWidth / bodyWidth);
      const visibleHeight = bodyHeight * scale * crop + 4;
      slot.dataset.close = String(!!member.close);
      const anchor = (left + right) / 2;
      const imageLeft = slotWidth / 2 - anchor * scale;

      slot.style.setProperty("--shadow-width", Math.min(slotWidth, bodyWidth * scale * 1.08) + "px");
      slot.style.setProperty("--shadow-height", Math.max(9, visibleHeight * .05) + "px");
      slot.style.left = `${slotLeft}px`;
      slot.style.width = `${slotWidth}px`;
      slot.style.top = `${base - visibleHeight}px`;
      slot.style.height = `${visibleHeight}px`;
      image.style.width = `${width * scale}px`;
      image.style.height = `${height * scale}px`;
      image.style.left = `${imageLeft}px`;
      image.style.top = `${2 - head * scale}px`;
      slot.dataset.character = member.id;
      slot.dataset.pose = member.pose;
      if (image.getAttribute("src") !== source) {
        image.onload = () => {
          if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
            image.animate([{opacity:.55, translate:"0 3px"}, {opacity:1, translate:"0 0"}],
              {duration:210, easing:"ease-out"});
          }
        };
        image.src = source;
      }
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
