import { m as maybeRenderHead, o as renderComponent, p as renderTemplate, y as addAttribute } from "./server_C5rgh8w6.mjs";
import { t as createAstro } from "./compiler_DZMPmd6V.mjs";
import { c as $$DialogTrigger, h as createComponent, s as $$Button } from "./Layout_ztpL6R28.mjs";
// src/components/buttons/MenuButton.astro
createAstro("https://astro.build");
var $$MenuButton = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$MenuButton;
	const { class: className, id, ...rest } = Astro.props;
	const user = Astro.locals.user;
	console.log("Image: ", user?.profile_image);
	return renderTemplate`${renderComponent($$result, "DialogTrigger", $$DialogTrigger, {
		"targetId": "menu-dialog",
		"asChild": true
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Button", $$Button, { "variant": "menu_open_button" }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<img${addAttribute(user?.profile_image, "src")}${addAttribute(`${className ?? ""} h-[50px] w-[50px] object-fit rounded-full pointer-events-none`, "class")}>` })}` })}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/buttons/MenuButton.astro", void 0);
export { $$MenuButton as t };
