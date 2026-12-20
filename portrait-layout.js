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
  // A colon changes the actor.
  const fullBody = {
    "stern": ["maraFix", 1254, 1254, 20, 72, 409, 1167, 0, 418],
    "speak": ["maraFix", 1254, 1254, 427, 74, 815, 1165, 418, 836],
    "laugh": ["maraFix", 1254, 1254, 842, 74, 1246, 1165, 836, 1254],
    "palms": ["hero", 1254, 1254, 60, 33, 396, 1220, 0, 418],
    "defeated": ["hero", 1254, 1254, 464, 52, 791, 1215, 418, 836],
    "hammer": ["hero", 1254, 1254, 863, 29, 1234, 1218, 836, 1254],
    "walk": ["travel", 1254, 1254, 17, 101, 470, 1126, 0, 470],
    "letter": ["travel", 1254, 1254, 470, 97, 800, 1141, 470, 836],
    "logs": ["travel", 1254, 1254, 877, 97, 1234, 1143, 836, 1254],
    "tongs": ["family", 1254, 1254, 15, 26, 440, 1232, 0, 440],
    "pendant": ["family", 1254, 1254, 452, 31, 848, 1233, 440, 848],
    "sticks": ["family", 1254, 1254, 910, 334, 1218, 1227, 848, 1254],
    "book": ["council", 1254, 1254, 17, 123, 414, 1137, 0, 416],
    "seal": ["council", 1254, 1254, 418, 124, 806, 1134, 416, 822],
    "orders": ["council", 1254, 1254, 823, 120, 1232, 1136, 822, 1254]};
  // Commas step through successive reactions within a single outcome.
  const direction = {
    1: "n n/lira:pendant palms defeated/u defeated/lira:a | t/gart:q a/i walk",
    2: "n/t q/lira:q | t/m n/lira:h",
    3: "a/a e/t q/village_elder:s | t/h t/village_elder:t",
    4: "n/n n/t q/q | t/m n/lira:t",
    5: "n/t q/q q | hammer/m defeated/a",
    6: "n/t q/h | t/h n/l",
    7: "n/p n/l q/n | letter/h walk",
    8: "n/t q/r | t/h q/i",
    9: "n/t q/q q | t/m q",
    10: "n/tongs q/t | walk walk",
    11: "walk q q | walk walk",
    12: "n/t q/h | t/h n",
    13: "letter letter | letter walk",
    14: "n/s q/u | t/h n/i",
    15: "walk q n q | walk walk",
    16: "n q q | t n",
    17: "n/t q/q | t/l n",
    18: "n q | q n",
    19: "walk n q | walk walk",
    20: "n/orders n/t q/q | t/m e/q",
    21: "n/p q/t q | t/q q/p",
    22: "tumannitsa:n q tumannitsa:b | tumannitsa:n tumannitsa:b",
    23: "n/r q/t | t/strannik:l n",
    24: "n/a q/p | t/h n",
    25: "n/orders q/t | t/q e/n",
    26: "n/t q/p | t/m n",
    27: "q/a q/t | t/q q/mara:t",
    28: "n/a q/t | t/q n",
    29: "n/p q/t | t/l q",
    30: "n/t q/s | t/h q/i",
    31: "q/orders n/t | t/m n",
    32: "n/s n/t q/n | t/h q/i",
    33: "n/t q/p n/h q | t/p n",
    34: "n/s q/u | t/h q/r",
    35: "hammer/n q/u n/t | t/r n/h",
    36: "q/book n/t | t/m n",
    37: "q/seal mara:h | a/a e/h",
    38: "n/t q/s | t/h n",
    39: "n/s q/t q | n/h defeated/i",
    40: "n/book q/mara:q q | t/m e/mara:seal",
    41: "defeated q/a q/t | t/a defeated/l",
    42: "n/n q/q q | t/m q",
    43: "n/t q/q | t/m n",
    44: "n/n q/t | q/s n/r n/h n/t",
    45: "t/u q/t q | n/r",
    46: "q/i defeated defeated/s | defeated",
    47: "n/n q/d n/q q/d n/d | n/sticks e/a,e/d",
    48: "n/t q/u n/s | logs/h n/r",
    49: "logs/t q/s | walk n/r",
    50: "vulture:n q vulture:b | vulture:n vulture:b",
    51: "n/r n/t q/s q | t/h n/i",
    52: "n/t q/s | n/r",
    53: "walk q/strannik:t n/strannik:q | t/strannik:m walk",
    54: "n/t q/u q/r | t/h q",
    55: "n/orders q/q q | t/m e/q",
    56: "n/farran:t n/s q | n/farran:m q/farran:q",
    57: "n/t q/q n/t q | t/m n",
    58: "n/book q/t | t/m n",
    59: "n/t q/q | n q",
    60: "palach:n palach:b q | palach:n palach:b",
    61: "n/t q/q | t/m e/a",
    62: "n q/t palms | n/m defeated/q",
    63: "n/t q/q | t/m n",
    64: "n/t q/q palms | t/l defeated/q",
    65: "n/t q/s | t/h q/i",
    66: "q/n q | t/a q/h",
    67: "q/a q/t | t/m n",
    68: "n/orders n/m | t/l",
    69: "n/u q/t | n/h",
    70: "defeated/h q/t | defeated",
    71: "n/lira:h n/l q | n/m",
    E1: "n/m n/council_chairman:h hammer/m",
    E2: "n/h n/ash_thorn_resident:h l/sticks n/l",
    E3: "n/h hammer/gart:m n/h",
    E4: "defeated defeated/council_chairman:s defeated/gart:q"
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
      const shots = match?.[2] == null ? beats.split(" ") : results.split(" ")[Number(match[2])].split(",");
      scene.actions.filter(a=>a.type==="text").forEach((a,i)=>{
        const shot = shots[Math.min(i,shots.length-1)];
        if (!shot) return;
        const cast = shot.split("/").map((token,j)=>{
          const [id,code] = token.includes(":") ? token.split(":") : [j ? actors[key] : hero,token];
          const pose = id==="vesk" && code==="q" ? "neutral" : id==="palach" && code==="b" ? "active" : poses[code] || code;
          return {id,pose};
        });
        cues.set(a.text.trim(),cast);
      });
    }
  }

  function getCast() {
    return currentCast().map(member => {
      if (member.id !== "mara") return member;
      const pose = member.src ? member.src.split("mara_").pop().split(".")[0] : member.pose;
      const replacement = {angry:"stern", talking:"speak", laughing:"laugh"}[pose];
      return replacement ? {id:"mara",pose:replacement} : member;
    });
  }

  function currentCast() {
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
    shade: ["marsh_sign", "misty_marsh", "ash_village", "ash_mountain_path", "forest_crossroads", "river_bank"],
    dim: ["blocked", "catacombs_entrance", "side_catacombs", "ribbon_hall", "ash_storage"]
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
      const sheet = member && fullBody[member.pose];
      const source = sheet ? 'assets/poses/' + sheet[0] + '.png' :
        member && (member.src || pathFor(member.id, member.pose));
      const dims = sheet ? sheet.slice(1) : bounds[source];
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
      image.style.clipPath = sheet
        ? `inset(0 ${100*(1-sheet[8]/width)}% 0 ${100*sheet[7]/width}%)` : "";
      // The forward boot extends under the adjacent sprite's sleeve.
      if (member.pose === "walk") image.style.clipPath = "polygon(0 0,36% 0,36% 70%,40% 74%,40% 100%,0 100%)";
      if (member.pose === "letter") image.style.clipPath = "polygon(36% 0,66% 0,66% 100%,40% 100%,40% 74%,36% 70%)";

      const scale = Math.min((portraitHeight - 4) * ratio / bodyHeight, slotWidth / bodyWidth);
      const visibleHeight = bodyHeight * scale + 4;

      const anchor = (left + right) / 2;
      const imageLeft = slotWidth / 2 - anchor * scale;

      slot.style.setProperty("--shadow-width", Math.min(slotWidth, bodyWidth * scale * 1.08) + "px");
      slot.style.setProperty("--shadow-height", Math.max(9, visibleHeight * .05) + "px");
      // Leave the warning stone visible beside the hero.
      const offset = solo && place === "marsh_sign" && member.id === hero
        ? Math.min(stageRect.width * .255, (slotWidth - bodyWidth * scale) / 2 - 3) : 0;
      slot.style.left = `${slotLeft + offset}px`;
      slot.style.width = `${slotWidth}px`;
      slot.style.top = `${bottom - visibleHeight}px`;
      slot.style.height = `${visibleHeight}px`;
      image.style.width = `${width * scale}px`;
      image.style.height = `${height * scale}px`;
      image.style.left = `${imageLeft}px`;
      image.style.top = `${2 - head * scale}px`;
      slot.dataset.character = member.id;
      slot.dataset.pose = member.pose;
      slot.style.scale = member.pose === "speak" ? "-1 1" : "";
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
