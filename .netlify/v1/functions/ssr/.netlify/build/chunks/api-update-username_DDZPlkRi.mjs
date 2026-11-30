import { t as __exportAll } from "./rolldown-runtime_782esTHO.mjs";
import { b as validateUserNameRegex, d as validateRepeatUserNameRegex } from "./regex_validators_CSYhY6ls.mjs";
import { b as updateUserNameById, r as checkUserNameExistense, u as getCurrentUserName } from "./queries_Jf6ugn8N.mjs";
import { n as slugifyUserName } from "./slug_converter_Trd-z775.mjs";
// src/pages/apis/users/api-update-username.ts
var api_update_username_exports = /* @__PURE__ */ __exportAll({ PATCH: () => PATCH });
var errorResponse = (error, status) => {
	return new Response(JSON.stringify({
		success: false,
		error
	}), {
		status,
		headers: { "Content-Type": "application/json" }
	});
};
var PATCH = async ({ request }) => {
	try {
		const formData = await request.formData();
		const userId = formData.get("user_id");
		if (!userId) return errorResponse(`No user found with ID: ${userId}`, 400);
		const newUserNameInput = formData.get("new_username_input");
		const repeatNewUserNameInput = formData.get("repeat_new_username_input");
		if (!newUserNameInput) return errorResponse("New username is required", 400);
		if (!repeatNewUserNameInput) return errorResponse("Repeated username is required", 400);
		const isNewUserNameValid = validateUserNameRegex(newUserNameInput);
		if (isNewUserNameValid) return errorResponse(isNewUserNameValid, 400);
		const areUserNamesMatching = validateRepeatUserNameRegex(newUserNameInput, repeatNewUserNameInput);
		if (areUserNamesMatching) return errorResponse(areUserNamesMatching, 400);
		const currentUserName = await getCurrentUserName(userId);
		if (currentUserName === null) return errorResponse("User not found", 404);
		if (newUserNameInput.trim() === currentUserName.trim()) return errorResponse("New username cannot match the current one", 400);
		if (await checkUserNameExistense(newUserNameInput, userId)) return errorResponse("Username is already taken", 409);
		const updatedUserName = await updateUserNameById(newUserNameInput, userId);
		if (updatedUserName === null) return errorResponse("Failed to update username", 500);
		const updatedSlug = slugifyUserName(updatedUserName);
		return new Response(JSON.stringify({
			success: true,
			message: "Username updated successfully",
			userName: updatedUserName,
			slug: updatedSlug
		}), {
			status: 200,
			headers: { "Content-Type": "application/json" }
		});
	} catch (error) {
		console.error("Failed to edit username:", error);
		console.error("Error message:", error instanceof Error ? error.message : error);
		return errorResponse("Failed to edit username", 500);
	}
};
// \0virtual:astro:page:src/pages/apis/users/api-update-username@_@ts
var page = () => api_update_username_exports;
export { page };
