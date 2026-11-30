import { t as __exportAll } from "./rolldown-runtime_782esTHO.mjs";
import { t as checkEmailExistense, y as updateUserEmailById } from "./queries_rQzUYpaZ.mjs";
import { m as validateUserEmailRepeatRegex, p as validateUserEmailRegex } from "./regex_validators_CSYhY6ls.mjs";
// src/pages/apis/users/api-update-user-email.ts
var api_update_user_email_exports = /* @__PURE__ */ __exportAll({ POST: () => POST });
var errorResponse = (error, status) => {
	return new Response(JSON.stringify({
		success: false,
		error
	}), {
		status,
		headers: { "Content-Type": "application/json" }
	});
};
var POST = async ({ request, locals }) => {
	const user = locals.user;
	if (!user) return errorResponse("User not authenticated", 401);
	const userId = user.id;
	const formData = await request.formData();
	const newUserEmailInput = formData.get("new_user_email_input");
	const newUserEmailRepeatInput = formData.get("repeat_new_user_email_input");
	if (!newUserEmailInput || !newUserEmailRepeatInput) return errorResponse("Both e-mail fields are required", 400);
	if (await checkEmailExistense(newUserEmailInput, userId)) return errorResponse("E-mail has already been taken", 400);
	const isNewEmailValid = validateUserEmailRegex(newUserEmailInput);
	if (isNewEmailValid) return errorResponse(isNewEmailValid, 400);
	const isRepeatEmailValid = validateUserEmailRepeatRegex(newUserEmailRepeatInput, newUserEmailInput);
	if (isRepeatEmailValid) return errorResponse(isRepeatEmailValid, 400);
	if (!await updateUserEmailById(newUserEmailInput, userId)) return errorResponse("Failed to update e-mail", 400);
	const logOutUrl = new URL("/apis/users/api-logout-user", request.url);
	const logOutResponse = await fetch(logOutUrl, {
		method: "POST",
		headers: { Cookie: request.headers.get("cookie") ?? "" }
	});
	const logOutCookie = logOutResponse.headers.get("set-cookie");
	if (!logOutResponse.ok) return errorResponse("Failed to force logout user", 500);
	return new Response(JSON.stringify({
		success: true,
		message: "E-mail successfully updated"
	}), {
		status: 200,
		headers: {
			"Content-Type": "application/json",
			...logOutCookie ? { "Set-Cookie": logOutCookie } : {}
		}
	});
};
// \0virtual:astro:page:src/pages/apis/users/api-update-user-email@_@ts
var page = () => api_update_user_email_exports;
export { page };
