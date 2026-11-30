import { m as maybeRenderHead, p as renderTemplate, t as spreadAttributes, y as addAttribute } from "./server_C5rgh8w6.mjs";
import { h as createComponent, m as renderScript } from "./Layout_ztpL6R28.mjs";
import { t as createAstro } from "./compiler_DZMPmd6V.mjs";
// src/components/counters/CharacterCounter.astro
createAstro("https://astro.build");
var $$CharacterCounter = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$CharacterCounter;
	const { class: className, id, maxLength, targetInputId, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<article${addAttribute(["character-counter self-end text-(--tertiary-color)", className], "class:list")}${addAttribute(targetInputId, "data-target-input-id")}${addAttribute(id, "id")}${spreadAttributes(rest)}><span class="current-character-amount text-(--primary-font)">0</span>/<span class="total-character-amount">${maxLength}</span></article>${renderScript($$result, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/counters/CharacterCounter.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/counters/CharacterCounter.astro", void 0);
export { $$CharacterCounter as t };
