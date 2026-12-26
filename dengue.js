(function(){
  const tips = ["Empty stored and standing water at least once a week.","Dengue mosquitoes bite mostly during the day. Cover arms and legs.","Keep water containers tightly closed.","Fever with body pain or rash? See a doctor early.","Do not take aspirin or ibuprofen if dengue is suspected."];
  const box = document.createElement("div");
  box.id = "dengueTip";
  let i = 0;
  const show = () => { box.textContent = "Dengue tip: " + tips[i++ % tips.length]; };
  show();
  setInterval(show, 8000);
  (document.querySelector(".main") || document.querySelector("main") || document.body).appendChild(box);
  const link = document.createElement("link");
  link.rel = "icon"; link.href = "dengue-icon.svg";
  document.head.appendChild(link);
})();