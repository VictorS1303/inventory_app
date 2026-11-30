import { t as __exportAll } from "./rolldown-runtime_782esTHO.mjs";
import { m as maybeRenderHead, o as renderComponent, p as renderTemplate, t as spreadAttributes, y as addAttribute } from "./server_C5rgh8w6.mjs";
import { t as createAstro } from "./compiler_DZMPmd6V.mjs";
import { a as $$Paragraph, d as $$Dialog, h as createComponent, l as $$DialogContent, m as renderScript, p as $$Heading, s as $$Button, t as $$Layout } from "./Layout_ztpL6R28.mjs";
import { t as $$Input } from "./input_B66B2h1s.mjs";
import { n as label_default, t as $$SubmitButton } from "./SubmitButton_BHggpweA.mjs";
// src/components/forms/LoginUserForm.astro
createAstro("https://astro.build");
var $$LoginUserForm = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$LoginUserForm;
	const { id, class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<form${addAttribute(id, "id")}${addAttribute(`login-user-form flex h-full w-full flex-1 flex-col rounded-md ${className ?? ""}`, "class")}${spreadAttributes(rest)} novalidate autocomplete="off">${renderComponent($$result, "Heading", $$Heading, {
		"class": "mb-4",
		"variant": "form_heading",
		"size": "2xl",
		"as": "h4"
	}, { "default": ($$result) => renderTemplate`
    Login
  ` })}<div class="flex flex-col gap-4"><div class="flex flex-col">${renderComponent($$result, "Label", label_default, {
		"for": "identifier_input",
		"class": "mb-1 text-sm leading-none text-(--secondary-color)"
	}, { "default": ($$result) => renderTemplate`
        E-mail or username
      ` })}${renderComponent($$result, "Input", $$Input, {
		"id": "identifier_input",
		"name": "identifier_input",
		"type": "text",
		"placeholder": "E-mail or username",
		"variant": "default_input",
		"required": true
	})}</div><div class="flex flex-col">${renderComponent($$result, "Label", label_default, {
		"for": "password_input",
		"class": "mb-1 text-sm leading-none text-(--secondary-color)"
	}, { "default": ($$result) => renderTemplate`
        Password
      ` })}<div class="flex flex-col gap-1">${renderComponent($$result, "Input", $$Input, {
		"id": "password_input",
		"name": "password_input",
		"type": "password",
		"placeholder": "Password",
		"autocomplete": "current-password",
		"variant": "default_input",
		"required": true
	})}${renderComponent($$result, "Paragraph", $$Paragraph, {
		"size": "sm",
		"class": "mb-2",
		"variant": "auth_text_paragraph"
	}, { "default": ($$result) => renderTemplate`
          Forgot your password? Update it${" "}${renderComponent($$result, "Button", $$Button, {
		"as": "a",
		"size": "sm",
		"href": "/forgot-password",
		"variant": "text_link"
	}, { "default": ($$result) => renderTemplate`
            here
          ` })}
          .
        ` })}</div></div></div>${renderComponent($$result, "SubmitButton", $$SubmitButton, { "variant": "secondary_button" }, { "default": ($$result) => renderTemplate`Login` })}</form>${renderScript($$result, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/forms/LoginUserForm.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/forms/LoginUserForm.astro", void 0);
// src/pages/index.astro
var pages_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => ""
});
var $$Index = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Login" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Dialog", $$Dialog, {
		"closeOnEscape": false,
		"closeOnOutsideInteract": false,
		"defaultOpen": true
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "DialogContent", $$DialogContent, { "variant": "default" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "LoginUserForm", $$LoginUserForm, {})}${renderComponent($$result, "Paragraph", $$Paragraph, {
		"size": "sm",
		"variant": "auth_paragraph_text"
	}, { "default": ($$result) => renderTemplate`
        Don't have an account? Register ${renderComponent($$result, "Button", $$Button, {
		"size": "base",
		"as": "a",
		"href": "/register-user",
		"variant": "text_link"
	}, { "default": ($$result) => renderTemplate`here` })}.
      ` })}` })}` })}` })}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/pages/index.astro", void 0);
var $$file = "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/pages/index.astro";
// \0virtual:astro:page:src/pages/index@_@astro
var page = () => pages_exports;
export { page };
