import { t as __exportAll } from "./rolldown-runtime_782esTHO.mjs";
import { m as maybeRenderHead, o as renderComponent, p as renderTemplate, t as spreadAttributes, u as renderSlot, y as addAttribute } from "./server_C5rgh8w6.mjs";
import { t as createAstro } from "./compiler_DZMPmd6V.mjs";
import { a as $$Paragraph, c as $$DialogTrigger, d as $$Dialog, f as $$DialogTitle, h as createComponent, l as $$DialogContent, m as renderScript, o as $$DialogCloseXButton, p as $$Heading, s as $$Button, u as $$DialogClose } from "./Layout_ztpL6R28.mjs";
import { t as $$GlobalBackButton } from "./GlobalBackButton_DTnSNvbk.mjs";
import { n as $$BaseContainer, t as $$Card } from "./card_D3JS1U8V.mjs";
import { t as $$MainLayout } from "./MainLayout_C-L4knCD.mjs";
import { m as getSingleUserBySlug } from "./queries_Jf6ugn8N.mjs";
import { t as $$Input } from "./input_B66B2h1s.mjs";
import { n as label_default, t as $$SubmitButton } from "./SubmitButton_BHggpweA.mjs";
import { t as $$CharacterCounter } from "./CharacterCounter_CcNQa-gL.mjs";
import "./regex_validators_CSYhY6ls.mjs";
// src/components/cards/UserSingleViewOverviewCard.astro
createAstro("https://astro.build");
var $$UserSingleViewOverviewCard = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$UserSingleViewOverviewCard;
	const { class: className, id, icon, information, ...rest } = Astro.props;
	return renderTemplate`<!-- 
<Heading
        class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        size="lg"
        variant="user_single_view_card_heading"
        as="h4"
        slot="user_single_view_card_title"
      >

-->${renderComponent($$result, "Card", $$Card, {
		"class": `grid place-content-center relative text-center bg-(--primary-color) shadow-md h-[190px] w-full md:w-[320px] ${className ?? ""}`,
		"id": id,
		...rest
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="absolute top-[16px] left-[16px] z-[1000] text-(--tertiary-color)">${renderSlot($$result, $$slots["icon"])}</div><div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col gap-1">${renderSlot($$result, $$slots["user_single_view_card_topic"])}${renderSlot($$result, $$slots["user_single_view_card_title"])}</div>` })}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/cards/UserSingleViewOverviewCard.astro", void 0);
// src/components/containers/UserSingleViewInfoCardsContainer.astro
createAstro("https://astro.build");
var $$UserSingleViewInfoCardsContainer = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$UserSingleViewInfoCardsContainer;
	const { class: className, id, cards = [] } = Astro.props;
	return renderTemplate`${renderComponent($$result, "BaseContainer", $$BaseContainer, {
		"id": id,
		"class": className
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="flex flex-col gap-4 md:flex-row h-[80vh] overflow-x-scroll px-2 py-1">${cards && cards.length > 0 ? cards.map((card) => renderTemplate`${renderComponent($$result, "UserSingleViewOverviewCard", $$UserSingleViewOverviewCard, {}, {
		"user_single_view_card_topic": ($$result) => renderTemplate`${renderComponent($$result, "Heading", $$Heading, {
			"size": "base",
			"as": "h4",
			"class": "uppercase",
			"variant": "overview_card_sub_heading",
			"slot": "user_single_view_card_topic"
		}, { "default": ($$result) => renderTemplate`${card.topic}` })}`,
		"user_single_view_card_title": ($$result) => renderTemplate`${renderComponent($$result, "Heading", $$Heading, {
			"size": "lg",
			"as": "h3",
			"variant": "user_single_view_card_heading",
			"slot": "user_single_view_card_title"
		}, { "default": ($$result) => renderTemplate`${card.information}` })}`
	})}`) : ""}</div>` })}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/containers/UserSingleViewInfoCardsContainer.astro", void 0);
// src/layouts/UserSingleViewPageLayout.astro
createAstro("https://astro.build");
var $$UserSingleViewPageLayout = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$UserSingleViewPageLayout;
	const { title } = Astro.props;
	return renderTemplate`${renderComponent($$result, "MainLayout", $$MainLayout, { "title": title }, {
		"default": ($$result) => renderTemplate`${renderSlot($$result, $$slots["default"])}`,
		"head": ($$result) => renderTemplate`${renderSlot($$result, $$slots["head"])}`,
		"body": ($$result) => renderTemplate`${renderSlot($$result, $$slots["user_info_overview"])}`
	})}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/layouts/UserSingleViewPageLayout.astro", void 0);
// src/components/forms/EditUserNameForm.astro
createAstro("https://astro.build");
var $$EditUserNameForm = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$EditUserNameForm;
	const { id, class: className, userId, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<form${addAttribute(id, "id")}${addAttribute(userId, "data-user-id")}${addAttribute(`edit-username-form flex h-full w-full flex-1 flex-col ${className ?? ""}`, "class")}${spreadAttributes(rest)} novalidate>${renderComponent($$result, "Heading", $$Heading, {
		"variant": "form_heading",
		"size": "2xl",
		"as": "h4"
	}, { "default": ($$result) => renderTemplate`
    Update Username
  ` })}<div class="flex flex-col gap-4"><div class="flex flex-col">${renderComponent($$result, "Label", label_default, { "class": "text-sm leading-none text-(--tertiary-color)" }, { "default": ($$result) => renderTemplate`
        Current username
      ` })}${renderComponent($$result, "Input", $$Input, {
		"id": "current_username_input",
		"name": "current_username_input",
		"type": "text",
		"placeholder": "Current username",
		"variant": "default_input",
		"disabled": true
	})}</div><div class="flex flex-col"><div class="mb-1 flex items-center justify-between gap-2">${renderComponent($$result, "Label", label_default, {
		"for": "new_username_input",
		"class": "text-sm leading-none text-(--secondary-color)"
	}, { "default": ($$result) => renderTemplate`
          New username
        ` })}${renderComponent($$result, "CharacterCounter", $$CharacterCounter, {
		"targetInputId": "new_username_input",
		"maxLength": 50,
		"class": "text-xs leading-none"
	})}</div>${renderComponent($$result, "Input", $$Input, {
		"id": "new_username_input",
		"name": "new_username_input",
		"type": "text",
		"placeholder": "New username",
		"variant": "default_input",
		"required": true
	})}</div><div class="flex flex-col"><div class="mb-1 flex items-center justify-between gap-2">${renderComponent($$result, "Label", label_default, {
		"for": "password_input",
		"class": "text-sm leading-none text-(--secondary-color)"
	}, { "default": ($$result) => renderTemplate`
          Repeat new username
        ` })}${renderComponent($$result, "CharacterCounter", $$CharacterCounter, {
		"targetInputId": "password_input",
		"maxLength": 50,
		"class": "text-xs leading-none"
	})}</div>${renderComponent($$result, "Input", $$Input, {
		"id": "repeat_new_username_input",
		"name": "repeat_new_username_input",
		"type": "text",
		"placeholder": "Repeat new username",
		"variant": "default_input",
		"required": true
	})}</div></div>${renderComponent($$result, "SubmitButton", $$SubmitButton, { "variant": "submit_button" }, { "default": ($$result) => renderTemplate`Update` })}</form>${renderScript($$result, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/forms/EditUserNameForm.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/forms/EditUserNameForm.astro", void 0);
// src/components/dialogs/EditUserNameDialog.astro
var $$EditUserNameDialog = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "Dialog", $$Dialog, { "id": "edit_username_dialog" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "DialogContent", $$DialogContent, { "variant": "default" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "DialogCloseXButton", $$DialogCloseXButton, { "variant": "close_x_button" })}${renderComponent($$result, "EditUserNameForm", $$EditUserNameForm, {})}` })}` })}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/dialogs/EditUserNameDialog.astro", void 0);
// src/components/dialogs/DeleteUserDialog.astro
var $$DeleteUserDialog = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "Dialog", $$Dialog, { "id": "delete_user_dialog" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "DialogContent", $$DialogContent, { "variant": "default" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "DialogCloseXButton", $$DialogCloseXButton, { "variant": "close_x_button" })}${renderComponent($$result, "Heading", $$Heading, {
		"as": "h3",
		"size": "xl",
		"variant": "form_heading"
	}, { "default": ($$result) => renderTemplate`
      Delete ${maybeRenderHead($$result)}<span data-user-name-heading></span>` })}${renderComponent($$result, "Paragraph", $$Paragraph, {
		"size": "base",
		"variant": "confirm_dialog_text"
	}, { "default": ($$result) => renderTemplate`
      Are you sure you want to delete your account, <span data-user-name-text></span>
      ? This cannot be undone!
    ` })}<div class="action-buttons-container mt-10 flex justify-center gap-4">${renderComponent($$result, "DialogClose", $$DialogClose, { "asChild": true }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Button", $$Button, {
		"class": "w-full uppercase font-semibold",
		"variant": "button_secondary"
	}, { "default": ($$result) => renderTemplate`
          Cancel
        ` })}` })}${renderComponent($$result, "Button", $$Button, {
		"class": "w-full uppercase font-semibold",
		"id": "confirm_delete_user_button",
		"variant": "button_secondary"
	}, { "default": ($$result) => renderTemplate`
        Delete
      ` })}</div>` })}` })}${renderScript($$result, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/dialogs/DeleteUserDialog.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/dialogs/DeleteUserDialog.astro", void 0);
// src/components/forms/EditUserEmailForm.astro
createAstro("https://astro.build");
var $$EditUserEmailForm = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$EditUserEmailForm;
	const { id, class: className, userId, currentUserEmail, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<form${addAttribute(id, "id")}${addAttribute(userId, "data-user-id")}${addAttribute(`edit-email-form flex h-full w-full flex-1 flex-col ${className ?? ""}`, "class")}${spreadAttributes(rest)} novalidate>${renderComponent($$result, "DialogTitle", $$DialogTitle, { "class": "flex flex-col gap-2" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Heading", $$Heading, {
		"variant": "form_heading",
		"size": "2xl",
		"as": "h4"
	}, { "default": ($$result) => renderTemplate`
      Update E-mail
    ` })}${renderComponent($$result, "Paragraph", $$Paragraph, {
		"class": "text-center -mt-6 mb-4",
		"size": "sm"
	}, { "default": ($$result) => renderTemplate`
      You will be logged out and forced to sign in again
    ` })}` })}<div class="flex flex-col gap-4"><div class="flex flex-col">${renderComponent($$result, "Label", label_default, {
		"for": "password_input",
		"class": "text-sm mb-1 leading-none text-(--secondary-color)"
	}, { "default": ($$result) => renderTemplate`
        Current e-mail
      ` })}${renderComponent($$result, "Input", $$Input, {
		"id": "current_user_email_input",
		"name": "current_user_email_input",
		"type": "text",
		"placeholder": "Current e-mail",
		"variant": "default_input",
		"value": currentUserEmail,
		"disabled": true
	})}</div><div class="flex flex-col">${renderComponent($$result, "Label", label_default, {
		"for": "new_user_email_input",
		"class": "text-sm mb-1 leading-none text-(--secondary-color)"
	}, { "default": ($$result) => renderTemplate`
        New e-mail
      ` })}${renderComponent($$result, "Input", $$Input, {
		"id": "new_user_email_input",
		"name": "new_user_email_input",
		"type": "text",
		"placeholder": "New e-mail",
		"variant": "default_input",
		"required": true
	})}</div><div class="flex flex-col">${renderComponent($$result, "Label", label_default, {
		"for": "repeat_new_user_email_input",
		"class": "text-sm mb-1 leading-none text-(--secondary-color)"
	}, { "default": ($$result) => renderTemplate`
        New e-mail
      ` })}${renderComponent($$result, "Input", $$Input, {
		"id": "repeat_new_user_email_input",
		"name": "repeat_new_user_email_input",
		"type": "text",
		"placeholder": "New e-mail",
		"variant": "default_input",
		"required": true
	})}</div></div>${renderComponent($$result, "SubmitButton", $$SubmitButton, { "variant": "submit_button" }, { "default": ($$result) => renderTemplate`Update` })}</form>${renderScript($$result, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/forms/EditUserEmailForm.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/forms/EditUserEmailForm.astro", void 0);
// src/components/dialogs/EditUserEmailDialog.astro
createAstro("https://astro.build");
var $$EditUserEmailDialog = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$EditUserEmailDialog;
	const { targetId, currentUserEmail } = Astro.props;
	return renderTemplate`${renderComponent($$result, "Dialog", $$Dialog, { "id": "edit_user_email_dialog" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "DialogContent", $$DialogContent, { "class": "fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-md w-[80vw] max-w-[400px] h-fit max-h-[90vh] overflow-visible bg-transparent p-0 bg-white rounded-md bg-white p-4" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "DialogCloseXButton", $$DialogCloseXButton, { "variant": "close_x_button" })}${renderComponent($$result, "EditUserEmailForm", $$EditUserEmailForm, { "currentUserEmail": currentUserEmail })}` })}` })}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/dialogs/EditUserEmailDialog.astro", void 0);
// src/pages/users/[slug].astro
var _slug__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Slug,
	file: () => $$file,
	getStaticPaths: () => getStaticPaths,
	url: () => $$url
});
createAstro("https://astro.build");
function getStaticPaths() {
	return users.map((user) => ({ params: {
		username: user.username.toLowerCase(),
		slug: user.slug
	} }));
}
var $$Slug = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Slug;
	const { username, slug } = Astro.params;
	const user = await getSingleUserBySlug(slug);
	const cards = user ? [{
		topic: "E-mail",
		information: user.email
	}, {
		topic: "Phone number",
		information: user.phone_number
	}] : [];
	const loggedInUser = Astro.locals.user;
	const currentUserEmail = user?.email ?? "";
	console.log("Current user e-mail: ", currentUserEmail);
	return renderTemplate`${renderComponent($$result, "UserSingleViewPageLayout", $$UserSingleViewPageLayout, { "title": `Welcome, ${user?.username}!` }, {
		"default": ($$result) => renderTemplate`${renderComponent($$result, "EditUserNameDialog", $$EditUserNameDialog, {})}${renderComponent($$result, "EditUserEmailDialog", $$EditUserEmailDialog, { "currentUserEmail": currentUserEmail })}${renderComponent($$result, "DeleteUserDialog", $$DeleteUserDialog, {})}`,
		"head": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="flex items-center gap-3 w-full"><img${addAttribute(user?.image_src, "src")} class="rounded-full h-[65px] w-[65px] object-cover"><div class="flex-1">${renderComponent($$result, "Heading", $$Heading, {
			"as": "h3",
			"size": "xl",
			"variant": "product_stock_page_heading"
		}, { "default": ($$result) => renderTemplate`${user?.username}` })}<div class="flex items-center justify-between w-full">${loggedInUser?.id === user?.id ? renderTemplate`<div class="product-action-buttons-container flex items-center gap-3">${renderComponent($$result, "DialogTrigger", $$DialogTrigger, {
			"targetId": "edit_username_dialog",
			"asChild": true
		}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Button", $$Button, {
			"size": "edit_button_sm",
			"variant": "edit_button",
			"id": "edit_user_name_button",
			"data-user-id": user?.id,
			"data-current-user-name": user?.username
		}, { "default": ($$result) => renderTemplate`
                Edit username
              ` })}` })}${renderComponent($$result, "DialogTrigger", $$DialogTrigger, {
			"targetId": "edit_user_email_dialog",
			"asChild": true
		}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Button", $$Button, {
			"size": "edit_button_sm",
			"variant": "edit_button",
			"id": "edit_user_email_button",
			"data-user-id": user?.id,
			"data-current-user-email": user?.email
		}, { "default": ($$result) => renderTemplate`
                Edit e-mail
              ` })}` })}${renderComponent($$result, "DialogTrigger", $$DialogTrigger, {
			"targetId": "delete_user_dialog",
			"asChild": true
		}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Button", $$Button, {
			"size": "delete_button_sm",
			"variant": "edit_button",
			"id": "delete_user_dialog_button",
			"data-user-id": user?.id,
			"data-username": user?.username
		}, { "default": ($$result) => renderTemplate`
                Delete user
              ` })}` })}</div>` : renderTemplate`<div class="flex-1"></div>`}<div class="hidden md:flex">${renderComponent($$result, "GlobalBackButton", $$GlobalBackButton, {
			"class": "hidden md:flex",
			"href": "/users"
		}, { "default": ($$result) => renderTemplate`<span>users</span>` })}</div></div></div></div>`,
		"user_info_overview": ($$result) => renderTemplate`<div class="mt-12 flex flex-col gap-2"><div class="flex items-center justify-between gap-2 mx-2">${renderComponent($$result, "Heading", $$Heading, {
			"as": "h3",
			"size": "xl",
			"variant": "product_stock_page_heading"
		}, { "default": ($$result) => renderTemplate`
        Get in touch
      ` })}<div class="flex md:hidden">${renderComponent($$result, "GlobalBackButton", $$GlobalBackButton, {
			"as": "a",
			"href": "/users"
		}, { "default": ($$result) => renderTemplate`
          users
        ` })}</div></div>${renderComponent($$result, "UserSingleViewInfoCardsContainer", $$UserSingleViewInfoCardsContainer, { "cards": cards })}</div>`
	})}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/pages/users/[slug].astro", void 0);
var $$file = "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/pages/users/[slug].astro";
var $$url = "/users/[slug]";
// \0virtual:astro:page:src/pages/users/[slug]@_@astro
var page = () => _slug__exports;
export { page };
