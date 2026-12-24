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

  let frame = 0;
  let definitions;

  // The actual PNG bounds keep transparent margins from shrinking or jumping between poses.
  const bounds = window.FIRE_SEEKER_SPRITE_BOUNDS;
  if (![stage,original,dialog,choices,name,text,topbar,bounds,document.getElementById("bgLayer")].every(Boolean)
      || !window.ResizeObserver) return;
  const layer = document.createElement("div");
  layer.className = "portrait-layer";
  layer.setAttribute("aria-hidden", "true");
  const slots = [0].map(() => {
    const slot = document.createElement("div");
    const image = document.createElement("img");
    slot.className = "portrait-slot";
    slot.hidden = true;
    image.alt = "";
    image.draggable = false;
    const shade=document.createElement("div");
    shade.className="incident-light";
    slot.append(image,shade);
    layer.append(slot);
    return { slot, image, shade };
  });
  stage.append(layer);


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
  const contours = {
  "kin0": "polygon(0.00% 0.00%,0.00% 100.00%,33.33% 100.00%,33.33% 39.23%,33.49% 38.76%,33.73% 38.28%,33.97% 37.80%,34.13% 37.32%,34.37% 36.84%,34.45% 36.36%,35.09% 35.89%,35.33% 35.41%,35.57% 34.93%,35.65% 34.45%,35.73% 33.97%,35.81% 33.49%,35.89% 33.01%,35.89% 32.54%,35.81% 32.06%,35.57% 31.58%,35.33% 31.10%,35.01% 30.62%,34.85% 30.14%,34.69% 29.67%,34.53% 29.19%,34.21% 28.71%,33.65% 28.23%,33.49% 27.75%,33.33% 27.27%,33.33% 0.00%)",
  "kin1": "polygon(33.33% 0.00%,33.33% 27.27%,33.49% 27.75%,33.65% 28.23%,34.21% 28.71%,34.53% 29.19%,34.69% 29.67%,34.85% 30.14%,35.01% 30.62%,35.33% 31.10%,35.57% 31.58%,35.81% 32.06%,35.89% 32.54%,35.89% 33.01%,35.81% 33.49%,35.73% 33.97%,35.65% 34.45%,35.57% 34.93%,35.33% 35.41%,35.09% 35.89%,34.45% 36.36%,34.37% 36.84%,34.13% 37.32%,33.97% 37.80%,33.73% 38.28%,33.49% 38.76%,33.33% 39.23%,33.33% 100.00%,66.67% 100.00%,66.67% 72.73%,66.19% 72.25%,65.95% 71.77%,65.95% 70.81%,66.03% 70.33%,66.11% 69.86%,66.19% 69.38%,66.27% 68.90%,66.35% 68.42%,66.43% 67.94%,66.51% 67.46%,66.43% 66.99%,66.35% 66.51%,66.27% 66.03%,66.03% 65.55%,65.79% 65.07%,65.47% 64.59%,65.23% 64.11%,65.23% 63.16%,65.31% 62.68%,65.39% 62.20%,65.47% 61.72%,65.63% 61.24%,65.71% 60.77%,65.79% 60.29%,65.87% 59.81%,65.79% 59.33%,65.39% 58.85%,64.99% 58.37%,64.51% 57.89%,64.51% 56.94%,64.67% 56.46%,64.75% 55.98%,64.91% 55.50%,64.99% 55.02%,65.15% 54.55%,65.23% 54.07%,65.31% 53.59%,65.47% 53.11%,65.55% 52.63%,65.63% 52.15%,65.71% 51.67%,65.79% 51.20%,65.95% 50.72%,66.03% 50.24%,66.11% 49.76%,66.19% 49.28%,66.11% 48.80%,65.63% 48.33%,65.07% 47.85%,64.67% 47.37%,64.59% 46.89%,64.59% 46.41%,64.75% 45.93%,64.99% 45.45%,65.15% 44.98%,65.31% 44.50%,65.47% 44.02%,65.63% 43.54%,65.87% 43.06%,65.95% 42.58%,66.11% 42.11%,66.35% 41.63%,66.43% 41.15%,66.51% 40.67%,66.11% 40.19%,65.63% 39.71%,65.39% 39.23%,65.31% 38.76%,65.31% 38.28%,65.47% 37.80%,65.63% 37.32%,65.87% 36.84%,66.11% 36.36%,66.27% 35.89%,66.51% 35.41%,66.67% 34.93%,66.67% 27.75%,66.75% 27.27%,67.22% 26.79%,67.62% 26.32%,68.02% 25.84%,68.74% 25.36%,68.82% 24.88%,65.07% 24.40%,66.51% 23.92%,66.67% 23.44%,66.67% 0.00%)",
  "kin2": "polygon(66.67% 0.00%,66.67% 23.44%,66.51% 23.92%,65.07% 24.40%,68.82% 24.88%,68.74% 25.36%,68.02% 25.84%,67.62% 26.32%,67.22% 26.79%,66.75% 27.27%,66.67% 27.75%,66.67% 34.93%,66.51% 35.41%,66.27% 35.89%,66.11% 36.36%,65.87% 36.84%,65.63% 37.32%,65.47% 37.80%,65.31% 38.28%,65.31% 38.76%,65.39% 39.23%,65.63% 39.71%,66.11% 40.19%,66.51% 40.67%,66.43% 41.15%,66.35% 41.63%,66.11% 42.11%,65.95% 42.58%,65.87% 43.06%,65.63% 43.54%,65.47% 44.02%,65.31% 44.50%,65.15% 44.98%,64.99% 45.45%,64.75% 45.93%,64.59% 46.41%,64.59% 46.89%,64.67% 47.37%,65.07% 47.85%,65.63% 48.33%,66.11% 48.80%,66.19% 49.28%,66.11% 49.76%,66.03% 50.24%,65.95% 50.72%,65.79% 51.20%,65.71% 51.67%,65.63% 52.15%,65.55% 52.63%,65.47% 53.11%,65.31% 53.59%,65.23% 54.07%,65.15% 54.55%,64.99% 55.02%,64.91% 55.50%,64.75% 55.98%,64.67% 56.46%,64.51% 56.94%,64.51% 57.89%,64.99% 58.37%,65.39% 58.85%,65.79% 59.33%,65.87% 59.81%,65.79% 60.29%,65.71% 60.77%,65.63% 61.24%,65.47% 61.72%,65.39% 62.20%,65.31% 62.68%,65.23% 63.16%,65.23% 64.11%,65.47% 64.59%,65.79% 65.07%,66.03% 65.55%,66.27% 66.03%,66.35% 66.51%,66.43% 66.99%,66.51% 67.46%,66.43% 67.94%,66.35% 68.42%,66.27% 68.90%,66.19% 69.38%,66.11% 69.86%,66.03% 70.33%,65.95% 70.81%,65.95% 71.77%,66.19% 72.25%,66.67% 72.73%,66.67% 100.00%,100.00% 100.00%,100.00% 0.00%)",
  "craft0": "polygon(0.00% 0.00%,0.00% 100.00%,33.33% 100.00%,33.33% 38.28%,33.25% 37.80%,33.09% 37.32%,32.85% 36.84%,32.70% 36.36%,32.62% 35.89%,32.62% 34.93%,32.78% 34.45%,33.09% 33.97%,33.33% 33.49%,33.33% 33.01%,33.89% 32.54%,33.89% 32.06%,33.97% 31.58%,33.33% 31.10%,33.33% 0.00%)",
  "craft1": "polygon(33.33% 0.00%,33.33% 31.10%,33.97% 31.58%,33.89% 32.06%,33.89% 32.54%,33.33% 33.01%,33.33% 33.49%,33.09% 33.97%,32.78% 34.45%,32.62% 34.93%,32.62% 35.89%,32.70% 36.36%,32.85% 36.84%,33.09% 37.32%,33.25% 37.80%,33.33% 38.28%,33.33% 100.00%,66.67% 100.00%,66.67% 54.07%,66.83% 53.59%,66.99% 53.11%,67.54% 52.63%,67.70% 52.15%,67.70% 51.20%,67.46% 50.72%,67.22% 50.24%,67.07% 49.76%,66.99% 49.28%,66.75% 48.80%,66.67% 48.33%,66.67% 40.19%,66.75% 39.71%,66.91% 39.23%,67.07% 38.76%,67.07% 38.28%,66.99% 37.80%,66.91% 37.32%,66.67% 36.84%,66.67% 0.00%)",
  "craft2": "polygon(66.67% 0.00%,66.67% 36.84%,66.91% 37.32%,66.99% 37.80%,67.07% 38.28%,67.07% 38.76%,66.91% 39.23%,66.75% 39.71%,66.67% 40.19%,66.67% 48.33%,66.75% 48.80%,66.99% 49.28%,67.07% 49.76%,67.22% 50.24%,67.46% 50.72%,67.70% 51.20%,67.70% 52.15%,67.54% 52.63%,66.99% 53.11%,66.83% 53.59%,66.67% 54.07%,66.67% 100.00%,100.00% 100.00%,100.00% 0.00%)"
};
  const updated = {"gart_talking": ["kin", 1254, 1254, 13, 70, 427, 1190, 0, 427],
    "lira_talking": ["kin", 1254, 1254, 427, 85, 817, 1188, 427, 817],
    "village_elder_surprised": ["kin", 1254, 1254, 817, 90, 1245, 1189, 817, 1254],
    "aldar_verin_talking": ["roadside", 1254, 1254, 41, 131, 357, 1110, 0, 367],
    "caravan_driver_talking": ["roadside", 1254, 1254, 368, 134, 786, 1107, 367, 799],
    "vesk_talking": ["roadside", 1254, 1254, 801, 122, 1236, 1110, 799, 1254],
    "anselm_talking": ["keepers", 1254, 1254, 435, 123, 830, 1136, 424, 832],
    "farran_talking": ["keepers", 1254, 1254, 834, 114, 1248, 1135, 832, 1254],
    "torna_talking": ["craft", 1254, 1254, 9, 132, 417, 1191, 0, 417],
    "road_master_talking": ["craft", 1254, 1254, 418, 114, 840, 1188, 417, 841],
    "tournament_participant_talking": ["craft", 1254, 1254, 862, 110, 1249, 1193, 841, 1254],
    "council_clerk_talking": ["hall", 1254, 1254, 35, 70, 379, 1186, 0, 418],
    "council_chairman_serious": ["hall", 1254, 1254, 422, 44, 818, 1189, 418, 836],
    "tournament_steward_serious": ["hall", 1254, 1254, 850, 55, 1227, 1182, 836, 1254],
    "ash_thorn_resident_talking": ["ash", 1254, 1254, 43, 31, 402, 1230, 0, 418],
    "little_girl_frightened": ["ash", 1254, 1254, 489, 188, 813, 1219, 418, 836],
    "little_girl_thoughtful": ["ash", 1254, 1254, 913, 186, 1219, 1219, 836, 1254],
    "tumannitsa_calm": ["legend", 1254, 1254, 11, 107, 401, 1173, 0, 411],
    "tumannitsa_alert": ["legend", 1254, 1254, 412, 107, 806, 1174, 411, 823],
    "palach_dormant": ["legend", 1254, 1254, 825, 83, 1245, 1164, 823, 1254]};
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
    "seal": ["maraSeal", 1024, 1536, 208, 13, 818, 1519, 0, 1024],
    "orders": ["council", 1254, 1254, 823, 120, 1232, 1136, 822, 1254]};
  // Commas step through successive reactions within a single outcome.
  const direction = {
    prologue: "n n n n n n n q palms walk",
    1: "n palms defeated | t/gart:q a/i walk",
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
    60: "palach:dormant palach:b q | palach:dormant palach:b",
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
  // Narration has no speaker field. These beats follow the other actor.
  // Numbers after the dot are one-based line numbers within the scene.
  const partnerBeats = new Set(`
    s1.2 s1.4 s2.1 s3.1 s3.2 s3.3 s4.1 s4.2 x4_0.1 s5.1 s6.1 s6.2
    s7.1 s7.2 x7_0.1 s8.1 x8_1.1 s9.1 s9.2 s10.1 s14.1 s17.1 x17_0.1
    s20.1 s20.2 s21.1 x21_0.1 x21_1.1 s23.1 s23.2 x23_0.1 s24.1 s24.2
    s25.1 x25_0.1 s26.1 s26.2 s27.1 x27_1.1 s28.1 s28.2 x28_0.1 s29.1
    x29_0.1 s30.1 s31.1 s31.2 s32.1 s32.2 x32_0.1 x32_1.1 s33.1 s33.3
    s34.1 s35.2 x35_1.2 s36.1 x36_0.1 s37.1 s38.1 s39.1 x39_0.1 x39_1.1
    s40.2 x40_1.1 s41.2 s42.2 x42_0.1 s44.1 x44_0.1 x44_2.1 x44_3.1
    s45.2 s46.1 s47.1 s47.2 s47.3 x47_0.2 x47_1.2 s48.2 s49.1 s51.1
    s51.2 s52.1 s53.2 x53_0.1 s54.1 x54_0.1 s55.1 s55.2 x55_0.1 s56.1
    s56.2 x56_0.1 x56_1.1 s57.1 s57.2 x57_0.1 s58.2 s59.1 x62_1.1 s63.1
    s64.1 x65_1.1 x66_0.1 s67.1 s68.1 x68_0.1 s69.1 x69_0.1 s70.2 s71.2
    E1.3 E2.3 E4.2
  `.trim().split(/\s+/));
  const overrides = {
    "s8.1":"village_elder:talking", "s14.1":"caravan_driver:talking", "s23.1":"strannik:neutral", "s23.2":"strannik:talking",
    "s32.2":"mara:speak", "x32_1.1":"mara:seal", "x35_1.2":"farran:amused",
    "x44_2.1":"farran:orders", "x44_3.1":"anselm:book",
    "x66_0.1":"council_chairman:serious", "x68_0.1":"kairen:letter",
    "x47_1.2":"ash_thorn_resident:talking", "E1.3":"kairen:hammer", "E2.3":"little_girl:thoughtful", "E2.4":"kairen:laughing", "s47.2":"little_girl:thoughtful", "x47_1.1":"kairen:walk",
    "s15R":"kairen:thoughtful", "s33R":"torna:talking",
    "s47R":"ash_thorn_resident:talking", "s57R":"anselm:talking"
  };
  let cues;
  function buildCues() {
    cues = new Map();
    const actors = {};
    for (const scene of window.STORY.scenes) {
      const match = /^(?:s|x)(\d+)(?:_(\d+))?$/.exec(scene.id);
      const key = match ? match[1] : scene.id;
      if (overrides[scene.id]) {
        const [id,pose] = overrides[scene.id].split(":");
        for (const a of scene.actions) if (a.type==="text") cues.set(a.text.trim(),[{id,pose}]);
        continue;
      }
      if (key.startsWith('quiet')) {
        for(const a of scene.actions) if(a.type==="text")
          cues.set(a.text.trim(),[{id:hero,pose:"thoughtful"}]);
        continue;
      }
      if (!direction[key]) continue;
      const [beats, results] = direction[key].split(" | ");
      if (!scene.id.startsWith("x")) actors[key] = scene.actions.find(a=>a.charId)?.charId;
      const shots = match?.[2] == null ? beats.split(" ") : results.split(" ")[Number(match[2])].split(",");
      scene.actions.filter(a=>a.type==="text").forEach((a,i)=>{
        if (scene.id === "prologue" && i < 7) return;
        const shot = shots[Math.min(i,shots.length-1)];
        if (!shot) return;
        const cast = shot.split("/").map((token,j)=>{
          const [id,code] = token.includes(":") ? token.split(":") : [j ? actors[key] : hero,token];
          const pose = id==="vesk" && code==="q" ? "neutral" : id==="palach" && code==="b" ? "active" : poses[code] || code;
          return {id,pose};
        });
        const beat = scene.id + "." + (i+1);
        let member = partnerBeats.has(beat) && cast[1] ? cast[1] : cast[0];
        if (overrides[beat]) {
          const [id,pose] = overrides[beat].split(":");
          member = {id,pose};
        }
        cues.set(a.text.trim(),[member]);
      });
    }
  }

  function getCast() {
    return currentCast().map(member => {
      if (member.id === "strannik" && member.pose === "talking") return {id:"strannik",pose:"neutral"};
      if (member.id !== "mara") return member;
      const pose = member.src ? member.src.split("mara_").pop().split(".")[0] : member.pose;
      const replacement = {angry:"stern", talking:"speak", laughing:"laugh"}[pose];
      return replacement ? {id:"mara",pose:replacement} : member;
    });
  }

  function currentCast() {
    if (!cues) buildCues();
    if (!choices.classList.contains("hidden")) return [{id:hero,pose:"thoughtful"}];
    const speaker = !name.classList.contains("hidden") && name.textContent.trim();
    if (speaker) {
      const id = Object.keys(definitions).find(k=>definitions[k].name===speaker);
      if (id) {
        const line = text.textContent.trim();
        const pose = id==="mara" && line.startsWith("Я дам тебе печать") ? "seal" :
          id==="little_girl" ? "thoughtful" :
          id==="council_chairman" || id==="tournament_steward" ? "serious" :
          id==="lira" && line.startsWith("Дай руку") ? "pendant" :
          id==="farran" && line.startsWith("Возьми.") ? "orders" :
          id==="tumannitsa" ? "alert" : "talking";
        return [{id,pose}];
      }
    }
    return cues.get(text.textContent.trim()) || [];
  }

  const background = document.getElementById("bgLayer");
  // Ambient exposure, saturation, light position in the standing figure, intensity, colour.
  // The key light is masked by the original transparent sprite on both camera angles.
  const lighting = {
    ancient_hall: [.86,.88,76,25,42,.35,"ember"],
    anselm_archive: [.93,.88,24,76,18,.27,"sky"],
    ash_hearth: [.89,.88,84,89,50,.44,"ember"],
    ash_mountain_path: [.89,.88,84,76,28,.32,"sun"],
    ash_storage: [.89,.84,23,70,26,.17,"sky"],
    ash_village: [.91,.85,19,28,40,.24,"sun"],
    blocked: [.78,.81,12,22,32,.48,"ember"],
    catacombs_entrance: [.81,.83,19,78,40,.47,"ember"],
    city_gate: [.99,.98,75,18,19,.14,"sky"],
    council_entrance: [1,.99,16,19,24,.13,"sun"],
    council_hall: [.93,.91,18,83,16,.39,"sky"],
    country_road: [1,1,24,80,18,.10,"sun"],
    forest_crossroads: [.93,.92,83,70,23,.18,"sun"],
    gart_smithy: [.94,.96,94,5,47,.42,"ember"],
    guard_training_yard: [1,.99,19,75,25,.12,"sun"],
    guild_hall: [.91,.91,15,28,15,.24,"sky"],
    lyra_garden: [1,1,13,16,21,.14,"sun"],
    marsh_sign: [.88,.79,25,74,19,.20,"sky"],
    misty_marsh: [.86,.77,77,85,23,.24,"sky"],
    north_outpost: [.97,.93,25,65,21,.14,"sky"],
    old_bridge: [1,1,16,76,23,.11,"sky"],
    prayer_furnace: [.89,.98,43,12,47,.53,"ember"],
    ribbon_hall: [.81,.83,83,16,44,.41,"ember"],
    river_bank: [.98,.98,80,85,23,.16,"sun"],
    river_ferry: [1,1,76,17,25,.13,"sky"],
    roadside_workshop: [.93,.94,16,76,24,.23,"sun"],
    side_catacombs: [.78,.81,75,84,39,.48,"ember"],
    torna_workshop: [.97,.98,86,95,43,.32,"ember"],
    tournament_square: [1,1,17,79,20,.12,"sun"],
    vesk_shop: [.93,.92,73,74,19,.24,"sun"],
    village_square: [1,1,24,21,23,.11,"sun"],
    wanderer_shelter: [.91,.94,19,16,25,.29,"sun"]
  };
  function lightFigure(entry, place, reverse, flipped) {
    const {slot,image}=entry;
    const profile=lighting[place];
    if(!profile)return;
    const [exposure,chroma,left,right,y,strength,key]=profile;
    const tone=stage.dataset.dawn;
    const night=tone==="home"||tone==="night";
    const dusk=tone==="hearth"||tone==="sunset";
    const dawn=tone==="early";
    const x=reverse?right:left;
    const ambient=night ? .82 : dusk ? .90 : dawn ? .94 : 1;
    const colour=night?"hue-rotate(7deg) saturate(.87)":dusk?"sepia(.08)":"";
    slot.style.setProperty("--light",`brightness(${exposure*ambient}) saturate(${chroma}) ${colour}`);
    slot.style.setProperty("--fall",((50-x)*.13)+"%");
    if(stage.dataset.speaker==="strannik"){
      slot.style.setProperty("--light", "brightness(1.09) contrast(1.08) saturate(.91)");
    }
    const shade=entry.shade;
    shade.dataset.key=dusk&&key==="sky"?"sun":key;
    shade.style.opacity=Math.min(.65,strength+(night || dusk ? .12 : 0));
    shade.style.maskImage=`radial-gradient(ellipse 52% 64% at ${flipped?100-x:x}% ${y}%, black 2%, #0009 48%, transparent 100%)`;
    if(shade.firstChild?.getAttribute("src")!==image.getAttribute("src"))shade.replaceChildren(image.cloneNode(false));
    shade.firstChild.style.cssText=image.style.cssText;
  }
  new MutationObserver(schedule).observe(background, {attributes:true, attributeFilter:["src"]});

  function render() {
    frame = 0;
    definitions = getDefinitions();
    if (!definitions || !Array.isArray(window.STORY?.scenes)) {
      stage.classList.remove("release-portraits");
      layer.hidden=true;
      return;
    }
    layer.hidden=false;
    stage.classList.add("release-portraits");

    const snap = n => Math.round(n * devicePixelRatio) / devicePixelRatio;
    const stageRect = stage.getBoundingClientRect();
    const barRect = topbar.getBoundingClientRect();
    // Keep feet behind the dialogue and choices without moving between lines.
    const bottom = stageRect.height * .966;
    const top = Math.max(0, barRect.bottom - stageRect.top);
    const available = Math.max(0, bottom - top);
    const cast = getCast();
    stage.dataset.speaker=cast[0]?.id || "";
    const speaking = choices.classList.contains("hidden") && !name.classList.contains("hidden") && name.textContent.trim();
    stage.dataset.angle = speaking ? (cast[0]?.id===hero ? "hero" : ["village_elder","gart","council_clerk"].includes(cast[0]?.id) ? "third" : "partner") : "wide";
    const place = background.src.split("/").pop().split(".")[0];
    stage.dataset.reverse = String(place.endsWith("_reverse"));
    layer.dataset.light = place.replace(/_reverse$/, "");

    const portraitHeight = Math.min(available - 10, stageRect.height * .84, stageRect.width * 1.82);
    const margin = Math.min(4, stageRect.width * 0.01);

    slots.forEach((entry, index) => {
      const { slot } = entry;
      const member = cast[index];
      const originalSource = member && (member.src || pathFor(member.id, member.pose));
      const key = originalSource && originalSource.split("/").pop().replace(/\.png$/, "");
      const sheet = member && (fullBody[member.pose] || updated[member.id + "_" + member.pose] || updated[key]);

      const source = sheet ? 'assets/poses/' + sheet[0] + '.png' :
        originalSource;
      const dims = sheet ? sheet.slice(1) : bounds[source];
      if (!member || !dims || available < 30) {
        entry.pending = null;
        slot.hidden = true;
        return;
      }


      // Never apply another sheet's crop to the pixels still in the browser's image buffer.
      if (entry.image.getAttribute("src") !== source) {
        slot.hidden = true;
        if (entry.pending?.getAttribute("src") !== source) {
          const next = new Image();
          entry.pending = next;
          next.alt = "";
          next.draggable = false;
          next.src = source;
          const commit = () => {
            if (entry.pending !== next) return;
            entry.pending = null;
            entry.image.replaceWith(next);
            entry.image = next;
            entry.fresh = true;
            schedule();
          };
          next.decode().then(commit, () => {
            if (next.complete && next.naturalWidth) commit();
            else if (!next.complete) next.onload = commit;
            else if (entry.pending === next) entry.pending = null;
          });
        }
        return;
      }
      entry.pending = null;
      const image = entry.image;
      slot.dataset.legacy = String(!sheet && member.id !== hero);
      const [width, height, left, head, right, feet] = dims;
      const bodyHeight = feet - head;
      const bodyWidth = right - left;

      const slotWidth = stageRect.width - margin * 2;
      const ratio = member.id === "little_girl" ? 0.64 : 1;
      image.style.clipPath = sheet
        ? `inset(0 ${100*(1-sheet[8]/width)}% 0 ${100*sheet[7]/width}%)` : "";
      if (sheet && (sheet[0] === "kin" || sheet[0] === "craft")) {
        image.style.clipPath = contours[sheet[0] + Math.round(sheet[7] * 3 / width)];
      }
      // The forward boot extends under the adjacent sprite's sleeve.
      if (member.pose === "walk") image.style.clipPath = "polygon(0 0,36% 0,36% 70%,40% 74%,40% 100%,0 100%)";
      if (member.pose === "letter") image.style.clipPath = "polygon(36% 0,66% 0,66% 100%,40% 100%,40% 74%,36% 70%)";

      const scale = Math.min((portraitHeight - 4) * ratio / bodyHeight, slotWidth / bodyWidth);
      const visibleHeight = bodyHeight * scale + 4;

      const anchor = (left + right) / 2;
      const imageLeft = slotWidth / 2 - anchor * scale;

      slot.style.setProperty("--shadow-width", Math.min(slotWidth, bodyWidth * scale * 1.08) + "px");
      slot.style.setProperty("--shadow-height", Math.max(9, visibleHeight * .05) + "px");
      slot.style.left = `${snap(margin)}px`;
      slot.style.width = `${snap(slotWidth)}px`;
      slot.style.top = `${snap(bottom - visibleHeight)}px`;
      slot.style.height = `${snap(visibleHeight)}px`;
      image.style.width = `${snap(width * scale)}px`;
      image.style.height = `${snap(height * scale)}px`;
      image.style.left = `${snap(imageLeft)}px`;
      image.style.top = `${snap(2 - head * scale)}px`;
      slot.dataset.character = member.id;
      slot.dataset.pose = member.pose;
      slot.style.scale = member.pose === "speak" ? "-1 1" : "";
      lightFigure(entry,layer.dataset.light,place.endsWith("_reverse"),member.pose==="speak");
      if (entry.fresh && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
        slot.animate([{opacity:.55, translate:"0 3px"}, {opacity:1, translate:"0 0"}],
          {duration:210, easing:"ease-out"});
      }
      entry.fresh = false;
      slot.hidden = false;
    });
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(render);
  }

  // The original engine still owns script progression, visual actions and save restoration.
  // The presentation reacts to its committed dialogue, choice and character state.
  const observer = new MutationObserver(schedule);
  observer.observe(stage,{attributes:true,attributeFilter:["data-dawn"]});
  observer.observe(original, { attributes: true, attributeFilter: ["class", "src", "data-char-id"] });
  observer.observe(name, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["class"] });
  observer.observe(text, { childList: true, subtree: true, characterData: true });
  observer.observe(choices, { attributes: true, attributeFilter: ["class"], childList: true });
  const resizeObserver = new ResizeObserver(schedule);
  [stage, topbar, dialog, choices].forEach(element => resizeObserver.observe(element));
  window.addEventListener("resize", schedule);
  schedule();
})();
