function snapSections(vm) {
  let sections = [...vm.$el.querySelectorAll(":scope > section")];
  let steps = new Map(sections.map((section) => [section, [...section.querySelectorAll(":scope > [data-snap]")]]));
  let targets = sections.flatMap((section) => [section, ...steps.get(section)]);
  let fit = () => {
    sections.forEach((section) => {
      let own = steps.get(section);
      let stepped = own.length > 0 && own.every((step) => step.getClientRects().length > 0);
      section.snapSkip = stepped;
      own.forEach((step) => step.snapSkip = !stepped);
    });
    targets.forEach((element) => {
      element.snap = element.offsetHeight <= window.innerHeight + 1;
    });
  };
  fit();
  document.fonts?.ready.then(fit);
  window.addEventListener("resize", fit);
  let removers = targets.map((element) => vm.$snap.addElement(element));
  return () => {
    window.removeEventListener("resize", fit);
    removers.forEach((remove) => remove());
  };
}
export {
  snapSections as s
};
