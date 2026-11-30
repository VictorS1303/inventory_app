import { m as maybeRenderHead, o as renderComponent, p as renderTemplate, u as renderSlot } from "./server_C5rgh8w6.mjs";
import { t as createAstro } from "./compiler_DZMPmd6V.mjs";
import { h as createComponent, t as $$Layout } from "./Layout_ztpL6R28.mjs";
// src/layouts/MainLayout.astro
createAstro("https://astro.build");
var $$MainLayout = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$MainLayout;
	const { title } = Astro.props;
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": title }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="flex w-full flex-none flex-col">${renderSlot($$result, $$slots["head"])}</div><div class="flex w-full flex-1 flex-col justify-start">${renderSlot($$result, $$slots["body"])}</div><div class="flex w-full flex-none flex-col">${renderSlot($$result, $$slots["in-main"])}</div>${renderSlot($$result, $$slots["default"])}` })}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/layouts/MainLayout.astro", void 0);
export { $$MainLayout as t };
