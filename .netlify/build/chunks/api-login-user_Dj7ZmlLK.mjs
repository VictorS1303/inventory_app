import { t as __exportAll } from "./rolldown-runtime_782esTHO.mjs";
import { _ as setSessionExpiration, h as loginUser } from "./queries_rQzUYpaZ.mjs";
import { v as validateUserLoginPasswordRegex, y as validateUserLoginRegex } from "./regex_validators_CSYhY6ls.mjs";
import { createHash, randomBytes } from "node:crypto";
import bcrypt from "bcrypt";
// src/lib/utils/calculators/session_expiration_calculator.ts
var calculateSessionExpirationTime = ({ start_time = /* @__PURE__ */ new Date(), days = 0, hours = 0, minutes = 0, seconds = 0, milliseconds = 0 }) => {
	return new Date(start_time.getTime() + (days * 24 * 60 * 60 * 1e3 + hours * 60 * 60 * 1e3 + minutes * 60 * 1e3 + seconds * 1e3 + milliseconds));
};
// src/pages/apis/users/api-login-user.ts
var api_login_user_exports = /* @__PURE__ */ __exportAll({ POST: () => POST });
var errorResponse = (error, status) => {
	return new Response(JSON.stringify({
		success: false,
		error
	}), {
		status,
		headers: { "Content-Type": "application/json" }
	});
};
var POST = async ({ request, cookies }) => {
	let formData;
	try {
		formData = await request.formData();
	} catch {
		return errorResponse("Invalid request data.", 400);
	}
	const userNameOrUserEmailInput = formData.get("identifier_input");
	if (!userNameOrUserEmailInput?.trim()) return errorResponse("User must provide a username or email address.", 400);
	const userNameOrUserEmailValidationError = validateUserLoginRegex(userNameOrUserEmailInput);
	if (userNameOrUserEmailValidationError) return errorResponse(userNameOrUserEmailValidationError, 400);
	const userPasswordInput = formData.get("password_input");
	if (!userPasswordInput?.trim()) return errorResponse("User must provide a password.", 400);
	const userPasswordValidationError = validateUserLoginPasswordRegex(userPasswordInput);
	if (userPasswordValidationError) return errorResponse(userPasswordValidationError, 400);
	const trimmedUserNameOrEmailInput = userNameOrUserEmailInput.trim();
	const authenticatedUser = await loginUser(trimmedUserNameOrEmailInput);
	if (!authenticatedUser) return errorResponse("Invalid username/email or password.", 401);
	const hashedUserPassword = authenticatedUser.password_hash;
	if (!await bcrypt.compare(userPasswordInput, hashedUserPassword)) return errorResponse("Invalid username/email or password.", 401);
	const sessionToken = randomBytes(32).toString("hex");
	const hashedSessionToken = createHash("sha256").update(sessionToken).digest("hex");
	const sessionExpiration = calculateSessionExpirationTime({ days: 7 });
	try {
		if (!await setSessionExpiration(authenticatedUser.id, hashedSessionToken, sessionExpiration)) return errorResponse("Unable to create user session.", 500);
	} catch {
		return errorResponse("An error occurred while creating the user session.", 500);
	}
	cookies.set("user-session-token", sessionToken, {
		httpOnly: true,
		secure: true,
		sameSite: "lax",
		path: "/",
		expires: sessionExpiration
	});
	return new Response(JSON.stringify({ success: true }), {
		status: 200,
		headers: { "Content-Type": "application/json" }
	});
};
// \0virtual:astro:page:src/pages/apis/users/api-login-user@_@ts
var page = () => api_login_user_exports;
export { page };
