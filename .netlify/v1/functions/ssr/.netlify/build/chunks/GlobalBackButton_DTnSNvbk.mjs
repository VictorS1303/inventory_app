import { m as maybeRenderHead, o as renderComponent, p as renderTemplate, u as renderSlot } from "./server_C5rgh8w6.mjs";
import { t as createAstro } from "./compiler_DZMPmd6V.mjs";
import { h as createComponent, s as $$Button } from "./Layout_ztpL6R28.mjs";
// src/components/buttons/GlobalBackButton.astro
createAstro("https://astro.build");
var $$GlobalBackButton = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$GlobalBackButton;
	const { class: className, href } = Astro.props;
	return renderTemplate`${renderComponent($$result, "Button", $$Button, {
		"as": "a",
		"class": `${className ?? ""}`,
		"href": href,
		"variant": "back_button",
		"size": "xs"
	}, { "default": ($$result) => renderTemplate`
  Back
  ${maybeRenderHead($$result)}<span class="hidden md:inline md:ml-1">to ${renderSlot($$result, $$slots["default"])}</span>` })}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/buttons/GlobalBackButton.astro", void 0);
export { $$GlobalBackButton as t };
