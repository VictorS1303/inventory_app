import { t as __exportAll } from "./rolldown-runtime_782esTHO.mjs";
import { l as getCurrentPasswordHash, x as updateUserPasswordHash } from "./queries_Jf6ugn8N.mjs";
import { C as validateUserRepeatPasswordRegex, x as validateUserPasswordRegex } from "./regex_validators_CSYhY6ls.mjs";
import bcrypt from "bcrypt";
// src/pages/apis/users/api-reset-user-password.ts
var api_reset_user_password_exports = /* @__PURE__ */ __exportAll({ POST: () => POST });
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
	const newPasswordInput = formData.get("new_password_input");
	const newRepeatPasswordInput = formData.get("new_repeat_password_input");
	if (!newPasswordInput || !newRepeatPasswordInput) return errorResponse("Both password fields are required", 400);
	const currentPasswordHash = await getCurrentPasswordHash(userId);
	const encryptedPasswordComparison = await bcrypt.compare(newPasswordInput, currentPasswordHash);
	if (currentPasswordHash && encryptedPasswordComparison) return errorResponse("Password already existing: ", 400);
	const newPasswordValidationError = validateUserPasswordRegex(newPasswordInput);
	if (newPasswordValidationError) return errorResponse(newPasswordValidationError, 400);
	const repeatPasswordValidationError = validateUserRepeatPasswordRegex(newRepeatPasswordInput, newPasswordInput);
	if (repeatPasswordValidationError) return errorResponse(repeatPasswordValidationError, 400);
	const hashedPassword = await bcrypt.hash(newPasswordInput, 12);
	if (!hashedPassword) return errorResponse("Password not hashed", 500);
	if (!await updateUserPasswordHash(hashedPassword, userId)) return errorResponse("Failed to update user password", 500);
	return new Response(JSON.stringify({
		success: true,
		message: "Password successfully reset"
	}), {
		status: 200,
		headers: { "Content-Type": "application/json" }
	});
};
// \0virtual:astro:page:src/pages/apis/users/api-reset-user-password@_@ts
var page = () => api_reset_user_password_exports;
export { page };
