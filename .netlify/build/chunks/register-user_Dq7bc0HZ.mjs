import { t as __exportAll } from "./rolldown-runtime_782esTHO.mjs";
import { m as maybeRenderHead, o as renderComponent, p as renderTemplate, t as spreadAttributes, y as addAttribute } from "./server_C5rgh8w6.mjs";
import { t as createAstro } from "./compiler_DZMPmd6V.mjs";
import { a as $$Paragraph, d as $$Dialog, h as createComponent, l as $$DialogContent, m as renderScript, p as $$Heading, s as $$Button, t as $$Layout } from "./Layout_ztpL6R28.mjs";
import { t as $$Input } from "./input_B66B2h1s.mjs";
import { t as $$Dropzone } from "./dropzone_DE0mFE7X.mjs";
import { n as label_default, t as $$SubmitButton } from "./SubmitButton_BHggpweA.mjs";
import { t as $$CharacterCounter } from "./CharacterCounter_CcNQa-gL.mjs";
import "./regex_validators_CSYhY6ls.mjs";
// src/components/forms/RegisterUserForm.astro
createAstro("https://astro.build");
var $$RegisterUserForm = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$RegisterUserForm;
	const { className, id, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<form${addAttribute(id, "id")}${addAttribute(`create-user-form flex h-full w-full min-w-0 flex-1 flex-col ${className ?? ""}`, "class")}${spreadAttributes(rest)} novalidate autocomplete="off">${renderComponent($$result, "Heading", $$Heading, {
		"variant": "form_heading",
		"size": "2xl",
		"as": "h4"
	}, { "default": ($$result) => renderTemplate`
    Register
  ` })}<div class="inputs-wrapper mt-4 flex w-full min-w-0 flex-col gap-4"><div class="flex min-w-0 flex-col gap-4 md:flex-row"><div class="flex min-w-0 flex-1 flex-col"><div class="mb-1 flex items-center justify-between gap-2">${renderComponent($$result, "Label", label_default, {
		"for": "first_name_input",
		"class": "text-sm leading-none text-(--secondary-color)"
	}, { "default": ($$result) => renderTemplate`
            First name
          ` })}${renderComponent($$result, "CharacterCounter", $$CharacterCounter, {
		"targetInputId": "first_name_input",
		"maxLength": 50,
		"class": "text-xs leading-none"
	})}</div>${renderComponent($$result, "Input", $$Input, {
		"id": "first_name_input",
		"name": "first_name_input",
		"type": "text",
		"placeholder": "First name",
		"variant": "default_input",
		"class": "w-full min-w-0",
		"required": true
	})}</div><div class="flex min-w-0 flex-1 flex-col"><div class="mb-1 flex items-center justify-between gap-2">${renderComponent($$result, "Label", label_default, {
		"for": "last_name_input",
		"class": "text-sm leading-none text-(--secondary-color)"
	}, { "default": ($$result) => renderTemplate`
            Last name
          ` })}${renderComponent($$result, "CharacterCounter", $$CharacterCounter, {
		"targetInputId": "last_name_input",
		"maxLength": 50,
		"class": "text-xs leading-none"
	})}</div>${renderComponent($$result, "Input", $$Input, {
		"id": "last_name_input",
		"name": "last_name_input",
		"type": "text",
		"placeholder": "Last name",
		"variant": "default_input",
		"class": "w-full min-w-0",
		"required": true
	})}</div></div><div class="flex gap-2 w-full min-w-0 flex-col md:flex-row"><div>${renderComponent($$result, "Label", label_default, {
		"for": "email_input",
		"class": "mb-1 text-sm leading-none text-(--secondary-color)"
	}, { "default": ($$result) => renderTemplate`
          E-mail
        ` })}${renderComponent($$result, "Input", $$Input, {
		"id": "email_input",
		"name": "email_input",
		"type": "email",
		"placeholder": "E-mail",
		"variant": "default_input",
		"class": "w-full min-w-0"
	})}</div><div>${renderComponent($$result, "Label", label_default, {
		"for": "phone_input",
		"class": "mb-1 text-sm leading-none text-(--secondary-color)"
	}, { "default": ($$result) => renderTemplate`
          Phone
        ` })}${renderComponent($$result, "Input", $$Input, {
		"id": "phone_input",
		"name": "phone_input",
		"type": "tel",
		"placeholder": "Phone",
		"variant": "default_input",
		"class": "w-full min-w-0"
	})}</div></div><div class="flex min-w-0 flex-col gap-4 md:flex-row"><div class="flex min-w-0 flex-1 flex-col"><div class="mb-1 flex items-center justify-between gap-2">${renderComponent($$result, "Label", label_default, {
		"for": "password_input",
		"class": "text-sm leading-none text-(--secondary-color)"
	}, { "default": ($$result) => renderTemplate`
            Password
          ` })}${renderComponent($$result, "CharacterCounter", $$CharacterCounter, {
		"targetInputId": "password_input",
		"maxLength": 30,
		"class": "text-xs leading-none"
	})}</div>${renderComponent($$result, "Input", $$Input, {
		"id": "password_input",
		"name": "password_input",
		"type": "password",
		"placeholder": "Password",
		"variant": "default_input",
		"class": "w-full min-w-0",
		"required": true
	})}</div><div class="flex min-w-0 flex-1 flex-col"><div class="mb-1 flex items-center justify-between gap-2">${renderComponent($$result, "Label", label_default, {
		"for": "repeat_password_input",
		"class": "text-sm leading-none text-(--secondary-color)"
	}, { "default": ($$result) => renderTemplate`
            Repeat password
          ` })}${renderComponent($$result, "CharacterCounter", $$CharacterCounter, {
		"targetInputId": "repeat_password_input",
		"maxLength": 30,
		"class": "text-xs leading-none"
	})}</div>${renderComponent($$result, "Input", $$Input, {
		"id": "repeat_password_input",
		"name": "repeat_password_input",
		"type": "password",
		"placeholder": "Repeat password",
		"variant": "default_input",
		"class": "w-full min-w-0",
		"required": true
	})}</div></div><div class="flex min-w-0 flex-col">${renderComponent($$result, "Label", label_default, {
		"for": "profile_image_input",
		"class": "mb-1 text-sm leading-none text-(--secondary-color)"
	}, { "default": ($$result) => renderTemplate`
        Upload profile image
      ` })}${renderComponent($$result, "Dropzone", $$Dropzone, {
		"class": "mb-5 h-[100px] w-full min-w-0 border-2 border-(--tertiary-color) md:h-[200px]",
		"name": "profile_image_input"
	})}</div></div>${renderComponent($$result, "SubmitButton", $$SubmitButton, { "class": "mt-4 h-11 w-full p-0 text-(--primary-color) uppercase font-semibold tracking-wide" }, { "default": ($$result) => renderTemplate`
    Register
  ` })}</form>${renderScript($$result, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/forms/RegisterUserForm.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/forms/RegisterUserForm.astro", void 0);
// src/pages/register-user.astro
var register_user_exports = /* @__PURE__ */ __exportAll({
	default: () => $$RegisterUser,
	file: () => $$file,
	url: () => $$url
});
var $$RegisterUser = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Register" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Dialog", $$Dialog, {
		"closeOnEscape": false,
		"closeOnOutsideInteract": false,
		"defaultOpen": true
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "DialogContent", $$DialogContent, { "variant": "default" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "RegisterUserForm", $$RegisterUserForm, {})}${renderComponent($$result, "Paragraph", $$Paragraph, {
		"size": "sm",
		"variant": "auth_paragraph_text"
	}, { "default": ($$result) => renderTemplate`
        Already registered? Login ${renderComponent($$result, "Button", $$Button, {
		"size": "base",
		"as": "a",
		"href": "/",
		"variant": "text_link"
	}, { "default": ($$result) => renderTemplate`here` })}.
      ` })}` })}` })}` })}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/pages/register-user.astro", void 0);
var $$file = "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/pages/register-user.astro";
var $$url = "/register-user";
// \0virtual:astro:page:src/pages/register-user@_@astro
var page = () => register_user_exports;
export { page };
