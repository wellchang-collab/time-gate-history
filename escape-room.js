(() => {
  "use strict";

  const course = window.renaissanceCourse;
  const steps = new Set(course.chapters.flatMap(chapter => chapter.steps.map(step => step.id)));
  const rooms = new Map(window.historyRoutes.events.filter(event => event.station && course.escapeRooms[event.id])
    .map(event => {
      const room = course.escapeRooms[event.id];
      return [event.id, {...room, entry: event.station, required: new Set(room.fragments.flatMap(([, tasks]) => tasks))}];
    }));
  const storageKey = "time-gate.renaissance.escape.1";
  let active = restore();

  function allowsStep(room, step, completed = []) {
    if (room.route) {
      const index = room.route.indexOf(step);
      return index >= 0 && room.route.slice(1, index).every(task => completed.includes(task));
    }
    return room.entry === "overview" ? steps.has(step) : step === room.entry;
  }

  function restore() {
    try {
      const stored = JSON.parse(sessionStorage.getItem(storageKey));
      const room = rooms.get(stored?.event);
      if (!room) return null;
      const storedTasks = new Set(Array.isArray(stored.completed) ? stored.completed : []);
      const completed = [...room.required].filter(task => storedTasks.has(task));
      return {
        event: stored.event,
        step: allowsStep(room, stored.step, completed) ? stored.step : room.entry,
        completed
      };
    } catch {
      return null;
    }
  }

  function persist() {
    try {
      if (active) sessionStorage.setItem(storageKey, JSON.stringify(active));
      else sessionStorage.removeItem(storageKey);
    } catch {
      // The current attempt still works when session storage is unavailable.
    }
  }

  function fragments() {
    if (!active) return [];
    return rooms.get(active.event).fragments.map(([label, tasks]) => ({
      label, missing: tasks.filter(task => !active.completed.includes(task))
    }));
  }

  function ready() {
    return Boolean(active) && fragments().every(fragment => fragment.missing.length === 0);
  }

  window.timeGateEscape = {
    get active() { return active; },
    get room() { return active ? rooms.get(active.event) : null; },
    fragments,
    ready,
    canVisit(step) {
      return !active || allowsStep(rooms.get(active.event), step, active.completed);
    },
    enter(event, step) {
      const room = rooms.get(event);
      if (active || !room) return;
      active = {event, step: allowsStep(room, step) ? step : room.entry, completed: []};
      persist();
    },
    visit(step) {
      if (!active) return true;
      if (!this.canVisit(step)) return false;
      if (active.step !== step) {
        active.step = step;
        persist();
      }
      return true;
    },
    completed(task) {
      return Boolean(active?.completed.includes(task));
    },
    solve(task) {
      if (!active || !rooms.get(active.event).required.has(task) || active.completed.includes(task)) return;
      active.completed.push(task);
      persist();
      document.dispatchEvent(new CustomEvent("timegate:escape-progress"));
    },
    leave() {
      if (!ready()) return false;
      active = null;
      persist();
      return true;
    }
  };
})();
