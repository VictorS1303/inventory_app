import { t as __exportAll } from "./rolldown-runtime_782esTHO.mjs";
import { m as maybeRenderHead, o as renderComponent, p as renderTemplate, t as spreadAttributes, y as addAttribute } from "./server_C5rgh8w6.mjs";
import { t as createAstro } from "./compiler_DZMPmd6V.mjs";
import { d as $$Dialog, h as createComponent, l as $$DialogContent, m as renderScript, p as $$Heading, t as $$Layout } from "./Layout_ztpL6R28.mjs";
import { t as $$Input } from "./input_B66B2h1s.mjs";
import { n as label_default, t as $$SubmitButton } from "./SubmitButton_BHggpweA.mjs";
import { t as $$CharacterCounter } from "./CharacterCounter_CcNQa-gL.mjs";
import "./regex_validators_CSYhY6ls.mjs";
// src/components/forms/ResetPasswordForm.astro
createAstro("https://astro.build");
var $$ResetPasswordForm = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ResetPasswordForm;
	const { id, class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<form${addAttribute(id, "id")}${addAttribute(`reset-password-form flex w-full flex-col min-h-[250px] ${className ?? ""}`, "class")}${spreadAttributes(rest)} novalidate autocomplete>${renderComponent($$result, "Heading", $$Heading, {
		"class": "mb-4",
		"variant": "form_heading",
		"size": "2xl",
		"as": "h4"
	}, { "default": ($$result) => renderTemplate`
    Reset Password
  ` })}<div class="flex flex-col gap-4"><div class="flex flex-col"><div class="mb-1 flex items-center justify-between gap-2">${renderComponent($$result, "Label", label_default, {
		"for": "new_password_input",
		"class": "text-sm leading-none text-(--secondary-color)"
	}, { "default": ($$result) => renderTemplate`
          New Password
        ` })}${renderComponent($$result, "CharacterCounter", $$CharacterCounter, {
		"targetInputId": "new_password_input",
		"maxLength": 30,
		"class": "text-xs leading-none"
	})}</div>${renderComponent($$result, "Input", $$Input, {
		"id": "new_password_input",
		"name": "new_password_input",
		"type": "password",
		"placeholder": "Password",
		"variant": "default_input",
		"required": true
	})}</div><div class="flex flex-col"><div class="mb-1 flex items-center justify-between gap-2">${renderComponent($$result, "Label", label_default, {
		"for": "repeat_new_password_input",
		"class": "text-sm leading-none text-(--secondary-color)"
	}, { "default": ($$result) => renderTemplate`
          Repeat new password
        ` })}${renderComponent($$result, "CharacterCounter", $$CharacterCounter, {
		"targetInputId": "repeat_new_password_input",
		"maxLength": 30,
		"class": "text-xs leading-none"
	})}</div>${renderComponent($$result, "Input", $$Input, {
		"id": "repeat_new_password_input",
		"name": "repeat_new_password",
		"type": "password",
		"placeholder": "Repeat new password",
		"autocomplete": "new-password",
		"variant": "default_input",
		"required": true
	})}</div></div>${renderComponent($$result, "SubmitButton", $$SubmitButton, {
		"class": "mt-4",
		"variant": "submit_button"
	}, { "default": ($$result) => renderTemplate`
    Reset password
  ` })}</form>${renderScript($$result, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/forms/ResetPasswordForm.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/forms/ResetPasswordForm.astro", void 0);
// src/pages/reset-password.astro
var reset_password_exports = /* @__PURE__ */ __exportAll({
	default: () => $$ResetPassword,
	file: () => $$file,
	url: () => $$url
});
var $$ResetPassword = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Reset Password" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Dialog", $$Dialog, {
		"closeOnEscape": false,
		"closeOnOutsideInteract": false,
		"defaultOpen": true
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "DialogContent", $$DialogContent, { "variant": "default" }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="max-h-[400px] overflow-y-auto rounded-md bg-white p-4"><div class="flex flex-col gap-2 justify-center items-center">${renderComponent($$result, "ResetPasswordForm", $$ResetPasswordForm, {})}</div></div>` })}` })}` })}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/pages/reset-password.astro", void 0);
var $$file = "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/pages/reset-password.astro";
var $$url = "/reset-password";
// \0virtual:astro:page:src/pages/reset-password@_@astro
var page = () => reset_password_exports;
export { page };
