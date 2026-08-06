/*
 * Token Action HUD (system module)
 * Multiverse-D616
 * Compatible with Foundry VTT v14 and Token Action HUD Core 2.1.x
 */

const MODULE_ID = "token-action-hud-multiverse-d616";
const SYSTEM_ID = "multiverse-d616";

// Token Action HUD Core 2.1.x is the v14-compatible branch.
// TAH Core 2.1 supports a major-only value ("2"), but we pin to 2.1 so
// worlds do not silently load this integration against the older 2.0 branch.
const REQUIRED_CORE_VERSION = "2.1";

function isMultiverseD616() {
  return game.system?.id === SYSTEM_ID;
}

function asHtmlRoot(html) {
  if (html instanceof HTMLElement) return html;
  if (html?.[0] instanceof HTMLElement) return html[0];
  if (html?.element instanceof HTMLElement) return html.element;
  if (html?.querySelectorAll) return html;
  return document.getElementById("token-action-hud-app");
}

function getHudActor(app, hudManager) {
  return (
    hudManager?.actionHandler?.actor ??
    app?.hudManager?.actionHandler?.actor ??
    game.tokenActionHud?.hudManager?.actionHandler?.actor ??
    canvas.tokens?.controlled?.[0]?.actor ??
    null
  );
}

function getActorItems(actor) {
  if (!actor?.items) return [];
  if (typeof actor.items.filter === "function") return actor.items.filter(() => true);
  return Array.from(actor.items);
}

function upFirst(value) {
  const s = String(value ?? "");
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : "";
}

function normalizeText(value) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLocaleLowerCase("pt-BR");
}

function getDurationValues(duration, depth = 0) {
  if (duration == null || depth > 2) return [];
  if (["string", "number", "boolean"].includes(typeof duration)) return [String(duration)];
  if (Array.isArray(duration)) return duration.flatMap((value) => getDurationValues(value, depth + 1));
  if (typeof duration !== "object") return [];

  const preferredKeys = ["value", "label", "name", "type", "duration"];
  const preferredValues = preferredKeys.flatMap((key) => getDurationValues(duration[key], depth + 1));
  if (preferredValues.length) return preferredValues;
  return Object.values(duration).flatMap((value) => getDurationValues(value, depth + 1));
}

function isPermanentPower(item) {
  const durationValues = getDurationValues(item?.system?.duration).map(normalizeText);
  return durationValues.some((value) => value === "permanent" || value === "permanente");
}

function comparePowerNames(a, b) {
  const locale = game.i18n?.lang ?? "pt-BR";
  return String(a ?? "").localeCompare(String(b ?? ""), locale, {
    sensitivity: "base",
    numeric: true,
  });
}

function getPowerActionElement(actionsEl, button) {
  for (const child of actionsEl.children) {
    if (child === button || child.contains(button)) return child;
  }
  return button.closest?.(".tah-action") ?? button.parentElement;
}

function clearPowerSizing(element) {
  if (!element) return;
  for (const property of [
    "width",
    "min-width",
    "max-width",
    "flex-basis",
    "grid-column",
  ]) {
    element.style?.removeProperty(property);
  }
}

function forceFullPowerNameLayout(button) {
  if (!button) return;

  // Token Action HUD Core limits action buttons to 200px and hides overflowing
  // inner text. POWERS uses one intrinsic-width grid column instead, so every
  // button can show its full name and the widest power defines the common width.
  button.style.setProperty("box-sizing", "border-box", "important");
  button.style.setProperty("width", "100%", "important");
  button.style.setProperty("min-width", "max-content", "important");
  button.style.setProperty("max-width", "none", "important");
  button.style.setProperty("white-space", "nowrap", "important");
  button.style.setProperty("overflow", "visible", "important");
  button.style.setProperty("text-overflow", "clip", "important");

  const content = button.querySelector?.(".tah-button-content");
  if (content) {
    content.style.setProperty("display", "flex", "important");
    content.style.setProperty("flex", "1 1 auto", "important");
    content.style.setProperty("width", "auto", "important");
    content.style.setProperty("min-width", "max-content", "important");
    content.style.setProperty("max-width", "none", "important");
    content.style.setProperty("white-space", "nowrap", "important");
    content.style.setProperty("overflow", "visible", "important");
    content.style.setProperty("text-overflow", "clip", "important");
  }

  const text = button.querySelector?.(".tah-button-text");
  if (text) {
    text.style.setProperty("display", "flex", "important");
    text.style.setProperty("flex", "0 0 auto", "important");
    text.style.setProperty("width", "max-content", "important");
    text.style.setProperty("min-width", "max-content", "important");
    text.style.setProperty("max-width", "none", "important");
    text.style.setProperty("white-space", "nowrap", "important");
    text.style.setProperty("text-wrap", "nowrap", "important");
    text.style.setProperty("overflow", "visible", "important");
    text.style.setProperty("text-overflow", "clip", "important");
  }

  const image = button.querySelector?.(".tah-button-image-wrapper");
  if (image) image.style.setProperty("flex", "0 0 auto", "important");

  const info = button.querySelector?.(".tah-info-container");
  if (info) info.style.setProperty("flex", "0 0 auto", "important");
}

function configurePowerGrid(actionsEl) {
  const buttons = Array.from(
    actionsEl.querySelectorAll('button.tah-action-button[data-action-id^="power-"]')
  );
  if (!buttons.length) return;

  actionsEl.classList.add("tah-m616-powers-grid");

  // The Core can place overflow containers around the action list. POWERS must
  // expand naturally, with no horizontal or vertical scrollbar created by them.
  let overflowHost = actionsEl.parentElement;
  while (overflowHost && overflowHost.id !== "token-action-hud-app") {
    overflowHost.classList.add("tah-m616-powers-overflow-host");
    overflowHost = overflowHost.parentElement;
  }

  const entries = buttons
    .map((button) => ({
      button,
      element: getPowerActionElement(actionsEl, button),
      name: button.querySelector?.(".tah-button-text")?.textContent?.trim()
        ?? button.textContent?.trim()
        ?? "",
    }))
    .filter((entry) => entry.element);

  entries.sort((a, b) => comparePowerNames(a.name, b.name));

  const desiredElements = entries.map((entry) => entry.element);
  const desiredSet = new Set(desiredElements);
  const currentElements = Array.from(actionsEl.children).filter((child) => desiredSet.has(child));
  const orderChanged =
    currentElements.length !== desiredElements.length ||
    desiredElements.some((element, index) => currentElements[index] !== element);

  if (orderChanged) {
    for (const element of desiredElements) actionsEl.appendChild(element);
  }

  // One max-content grid track automatically takes the intrinsic width of the
  // widest complete power button. Grid stretching then gives that same width to
  // every other cell, without timing-sensitive JavaScript measurements.
  actionsEl.style.removeProperty("--tah-m616-power-columns");
  actionsEl.style.removeProperty("--tah-m616-power-width");

  for (const entry of entries) {
    clearPowerSizing(entry.element);
    clearPowerSizing(entry.button);
    entry.element.style.setProperty("box-sizing", "border-box", "important");
    entry.element.style.setProperty("overflow", "visible", "important");
    forceFullPowerNameLayout(entry.button);
  }
}

const hudPatchStates = new WeakMap();

function scheduleHudPatch(root, app = null, hudManager = null) {
  if (!root?.isConnected) return;

  const state = hudPatchStates.get(root) ?? {};
  state.app = app ?? state.app ?? null;
  state.hudManager = hudManager ?? state.hudManager ?? null;

  if (state.raf1) cancelAnimationFrame(state.raf1);
  if (state.raf2) cancelAnimationFrame(state.raf2);

  state.raf1 = requestAnimationFrame(() => {
    state.raf1 = null;
    state.raf2 = requestAnimationFrame(() => {
      state.raf2 = null;
      if (root.isConnected) patchTokenActionHud(root, state.app, state.hudManager);
    });
  });

  hudPatchStates.set(root, state);
}

function ensureHudReflowWatcher(root, app = null, hudManager = null) {
  if (!root?.querySelectorAll) return;

  const existing = hudPatchStates.get(root);
  if (existing?.observer) {
    existing.app = app ?? existing.app ?? null;
    existing.hudManager = hudManager ?? existing.hudManager ?? null;
    return;
  }

  const state = existing ?? {};
  state.app = app ?? null;
  state.hudManager = hudManager ?? null;

  state.observer = new MutationObserver((mutations) => {
    const requiresPatch = mutations.some((mutation) => {
      if (mutation.type === "childList") {
        const changedNodes = [...mutation.addedNodes, ...mutation.removedNodes];
        if (
          changedNodes.length > 0 &&
          changedNodes.every(
            (node) => node.nodeType === Node.ELEMENT_NODE && node.classList?.contains("tah-m616-measure-grid")
          )
        ) {
          return false;
        }
        return true;
      }
      if (mutation.type !== "attributes") return false;

      // Ignore our own final width writes. Tab/group visibility changes use
      // class/hidden/ARIA attributes and must trigger a fresh layout pass.
      return ["class", "hidden", "aria-selected", "aria-expanded"].includes(
        mutation.attributeName
      );
    });

    if (requiresPatch) scheduleHudPatch(root, state.app, state.hudManager);
  });

  state.observer.observe(root, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ["class", "hidden", "aria-selected", "aria-expanded"],
  });

  state.onClick = () => scheduleHudPatch(root, state.app, state.hudManager);
  root.addEventListener("click", state.onClick, true);

  hudPatchStates.set(root, state);
}

let documentHudObserver = null;

function ensureDocumentHudWatcher() {
  if (documentHudObserver || !document.body) return;

  documentHudObserver = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      for (const node of mutation.addedNodes) {
        if (node.nodeType !== Node.ELEMENT_NODE) continue;

        const root = node.id === "token-action-hud-app"
          ? node
          : node.querySelector?.("#token-action-hud-app");

        if (!root) continue;
        ensureHudReflowWatcher(root);
        scheduleHudPatch(root);
        return;
      }
    }
  });

  documentHudObserver.observe(document.body, { childList: true, subtree: true });

  const existingRoot = document.getElementById("token-action-hud-app");
  if (existingRoot) {
    ensureHudReflowWatcher(existingRoot);
    scheduleHudPatch(existingRoot);
  }
}

/**
 * Patch Token Action HUD DOM after render/update to enable Multiverse-D616 hover
 * tooltips (MMHT) on Power actions, matching the actor sheet behavior.
 */
function patchTokenActionHud(rootLike, app = null, hudManager = null) {
  try {
    if (!isMultiverseD616()) return;

    const actor = getHudActor(app, hudManager);
    if (!actor) return;

    const root = asHtmlRoot(rootLike);
    if (!root?.querySelectorAll) return;

    ensureHudReflowWatcher(root, app, hudManager);

    // Tag the ABILITIES container and configure the POWERS grid.
    for (const actionsEl of root.querySelectorAll(".tah-actions")) {
      if (actionsEl.querySelector('button.tah-action-button[data-action-id^="ability-"]')) {
        actionsEl.classList.add("tah-m616-abilities-row");
      }
      configurePowerGrid(actionsEl);
    }

    // Only patch Power actions for MMHT tooltips.
    const buttons = root.querySelectorAll('button.tah-action-button[data-action-id^="power-"]');

    for (const btn of buttons) {
      const actionId = btn.dataset?.actionId ?? "";
      if (!actionId.startsWith("power-")) continue;

      const itemId = actionId.slice("power-".length);
      const item = actor.items?.get?.(itemId);
      if (!item) continue;

      // Avoid double tooltips (Foundry default + MMHT).
      btn.removeAttribute("data-tooltip");
      btn.removeAttribute("data-tooltip-class");
      btn.removeAttribute("data-tooltip-direction");

      const sys = item.system ?? {};
      btn.dataset.mmhtType = upFirst(item.type || "Item");
      btn.dataset.mmhtTitle = item.name ?? "";

      const cost = sys?.cost?.value ?? sys?.cost ?? "";
      const range = sys?.range ?? sys?.distance ?? "";
      const action = sys?.action ?? sys?.activation ?? "";
      const trigger = sys?.trigger ?? "";
      const duration = sys?.duration ?? "";
      const desc = sys?.description ?? sys?.desc ?? sys?.details ?? "";
      const effect = sys?.effect ?? sys?.effects ?? "";

      if (cost) btn.dataset.mmhtCost = String(cost);
      if (range) btn.dataset.mmhtRange = String(range);
      if (action) btn.dataset.mmhtAction = String(action);
      if (trigger) btn.dataset.mmhtTrigger = String(trigger);
      if (duration) btn.dataset.mmhtDuration = String(duration);
      if (desc) btn.dataset.mmhtDesc = String(desc);
      if (effect) btn.dataset.mmhtEffect = typeof effect === "string" ? effect : JSON.stringify(effect);
    }
  } catch (error) {
    console.warn(`[${MODULE_ID}] Token Action HUD patch failed`, error);
  }
}

Hooks.once("ready", () => ensureDocumentHudWatcher());

// Legacy/Application render hook retained for Core 2.x compatibility.
Hooks.on("renderTokenActionHud", (app, html) => {
  ensureDocumentHudWatcher();
  patchTokenActionHud(html, app);
});

// Core-level hook retained as a safety net after HUD updates/customization changes.
Hooks.on("tokenActionHudCoreHudUpdated", (...args) => {
  const root = document.getElementById("token-action-hud-app");
  const hudManager = args.find((arg) => arg?.actionHandler?.actor || arg?.hudManager?.actionHandler?.actor) ?? null;
  patchTokenActionHud(root, null, hudManager?.hudManager ?? hudManager);
});

/**
 * Registers this system module with Token Action HUD Core after the core API becomes available.
 */
Hooks.once("tokenActionHudCoreApiReady", (coreModule) => {
  try {
    if (!isMultiverseD616()) return;
    if (!coreModule?.api) return;

    const CoreSystemManager = coreModule.api.SystemManager;
    const CoreActionHandler = coreModule.api.ActionHandler;

    class ActionHandlerMultiverseD616 extends CoreActionHandler {
      /**
       * Build actions for the HUD.
       * @param {string[]} groupIds
       */
      async buildSystemActions(groupIds) {
        const actor = this.actor ?? this.actors?.[0];
        if (!actor) return;

        const ids = Array.isArray(groupIds) ? groupIds : [];

        // -------------------------
        // ABILITIES
        // -------------------------
        if (ids.includes("abilities") || ids.includes("abilities-list")) {
          const abilityOrder = ["mle", "agl", "res", "vig", "ego", "log"];

          const actions = [];
          for (let i = 0; i < abilityOrder.length; i++) {
            const key = abilityOrder[i];
            const ability = actor.system?.abilities?.[key];
            if (!ability) continue;

            const displayName = ability.label ?? key;
            const order = i + 1;
            const prefix = String(order).padStart(2, "0");
            // Hidden numeric prefix keeps correct ordering even when Token Action HUD sorting is enabled.
            const name = `<span class="tah-m616-sortkey" style="display:none">${prefix}</span>${displayName}`;
            const listName = `${prefix} ${displayName}`;
            const formula = `{1d6,1dm,1d6}+@abilities.${key}.value`;

            actions.push(
              this.createAction({
                id: `ability-${key}`,
                name,
                listName,
                useRawHtmlName: true,
                order,
                systemSelected: true,
                onClick: () => this.#rollFromSheetDataset(actor, { formula, label: displayName }, null),
              })
            );
          }

          this.addActions(actions, { id: "abilities-list", type: "system" });
        }

        // -------------------------
        // POWERS
        // -------------------------
        if (ids.includes("powers") || ids.includes("powers-list")) {
          const powerItems = getActorItems(actor)
            .filter((item) => item?.type === "power" && !isPermanentPower(item))
            .sort((a, b) => comparePowerNames(a.name, b.name));

          const actions = [];
          for (let index = 0; index < powerItems.length; index++) {
            const item = powerItems[index];
            const itemId = item.id ?? item._id;
            if (!itemId) continue;

            const name = item.name ?? "(Power)";
            const img = item.img;

            // Always use the system Item workflow. Building a Roll directly here
            // skipped Focus costs, Concentration, saved targets, damage context,
            // hooks, and the system's assisted Turn Tracker.
            actions.push(
              this.createAction({
                id: `power-${itemId}`,
                name,
                listName: name,
                img,
                order: index + 1,
                systemSelected: true,
                onClick: () => item.roll(),
              })
            );
          }

          this.addActions(actions, { id: "powers-list", type: "system" });
        }
      }

      /**
       * Reproduce the same roll flow used by the Multiverse-D616 actor sheets.
       * @param {Actor} actor
       * @param {object} dataset
       * @param {string|null} itemId
       */
      #rollFromSheetDataset(actor, dataset, itemId) {
        if (!actor || !dataset) return;

        const item = itemId ? actor.items?.get?.(itemId) : null;

        // Same behavior as the sheet: if rollType=item, call item.roll().
        if (dataset.rollType === "item") {
          item?.roll?.();
          return;
        }

        if (!dataset.formula) return;

        const ability = CONFIG.MULTIVERSE_D616?.damageAbility?.[dataset.label] ?? dataset.label;

        let label = `ability: ${ability}`;
        if (item) label += `<br/>${item.type}: ${item.name}`;

        let title = "";
        if (dataset.power) title = `[power] ${dataset.power}`;
        if (dataset.damagetype) label = `${label}<br/>damagetype: ${dataset.damagetype}`;

        const speaker = ChatMessage.getSpeaker({ actor });
        const messageMode = game.settings.get("core", "messageMode");

        // The sheet posts the power description/effect before the roll.
        if (item?.system?.description) {
          const content = `<div>${item.system.description}</div><div>${item.system.effect ? item.system.effect : ""}</div>`;
          const chatData = {
            author: game.user?.id,
            speaker,
            flavor: label,
            content,
          };
          ChatMessage.create(
            ChatMessage.applyMode?.(chatData, messageMode) ?? chatData
          );
        }

        const RollClass = CONFIG.Dice?.MarvelMultiverseRoll ?? Roll;
        const roll = new RollClass(dataset.formula, actor.getRollData());

        roll.toMessage(
          { author: game.user?.id, speaker, flavor: label, title },
          { messageMode, itemId }
        );
      }
    }

    class SystemManagerMultiverseD616 extends CoreSystemManager {
      getActionHandler() {
        return new ActionHandlerMultiverseD616();
      }

      // Important: return null/undefined so Core falls back to its default RollHandler.
      getRollHandler() {
        return null;
      }

      getAvailableRollHandlers() {
        return { core: "Core" };
      }

      async registerDefaults() {
        // Default groups (used by customization UI).
        const groups = [
          { id: "abilities", name: "ABILITIES", type: "system" },
          { id: "abilities-list", name: "ABILITIES", type: "system" },
          { id: "powers", name: "POWERS", type: "system" },
          { id: "powers-list", name: "POWERS", type: "system" },
        ];

        // Default layout (tabs at level 1, list subgroups at level 2).
        const layout = [
          {
            id: "abilities",
            nestId: "abilities",
            name: "ABILITIES",
            type: "system",
            settings: { style: "tab", showTitle: true },
            groups: [
              {
                id: "abilities-list",
                nestId: "abilities_abilities-list",
                name: "ABILITIES",
                type: "system",
                settings: { style: "list", showTitle: false, sort: false },
              },
            ],
          },
          {
            id: "powers",
            nestId: "powers",
            name: "POWERS",
            type: "system",
            settings: { style: "tab", showTitle: true },
            groups: [
              {
                id: "powers-list",
                nestId: "powers_powers-list",
                name: "POWERS",
                type: "system",
                settings: { style: "list", showTitle: false, sort: false },
              },
            ],
          },
        ];

        return { groups, layout };
      }
    }

    const mod = game.modules.get(MODULE_ID);
    if (!mod) return;

    mod.api = {
      requiredCoreModuleVersion: REQUIRED_CORE_VERSION,
      SystemManager: SystemManagerMultiverseD616,
    };

    // Tell Token Action HUD Core that the system module is ready.
    Hooks.callAll("tokenActionHudSystemReady", mod);
  } catch (error) {
    console.error(`[${MODULE_ID}] Failed to register system module`, error);
  }
});
