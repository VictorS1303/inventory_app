import { t as __exportAll } from "./rolldown-runtime_782esTHO.mjs";
import { t as pool } from "./database_g-OfOdBw.mjs";
import { C as validateUserRepeatPasswordRegex, S as validateUserPhoneNumberRegex, _ as validateUserLastNameRegex, g as validateUserFirstNameRegex, h as validateUserExistsRegex, p as validateUserEmailRegex, r as validateImageRegex, x as validateUserPasswordRegex } from "./regex_validators_CSYhY6ls.mjs";
import { n as checkIfUserExists } from "./queries_rQzUYpaZ.mjs";
import { randomUUID } from "node:crypto";
import { mkdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import bcrypt from "bcrypt";
// src/lib/utils/image_storage/user_image_storage.ts
var USER_IMAGE_DIRECTORY = path.join(process.cwd(), "public", "uploads", "users");
var USER_IMAGE_PUBLIC_PATH = "/uploads/users/";
var IMAGE_EXTENSIONS = {
	"image/jpeg": ".jpg",
	"image/png": ".png",
	"image/webp": ".webp"
};
var saveUserImage = async (file) => {
	const fileExtension = IMAGE_EXTENSIONS[file.type];
	if (!fileExtension) throw new Error("Unsupported user image format.");
	const fileName = `${randomUUID()}${fileExtension}`;
	await mkdir(USER_IMAGE_DIRECTORY, { recursive: true });
	await writeFile(path.join(USER_IMAGE_DIRECTORY, fileName), Buffer.from(await file.arrayBuffer()), { flag: "wx" });
	return `${USER_IMAGE_PUBLIC_PATH}${fileName}`;
};
var deleteUserImage = async (imagePath) => {
	const fileName = path.basename(imagePath);
	if (imagePath !== `${USER_IMAGE_PUBLIC_PATH}${fileName}` || !/^[0-9a-f-]{36}\.(jpg|png|webp)$/i.test(fileName)) throw new Error("Invalid user image path.");
	await unlink(path.join(USER_IMAGE_DIRECTORY, fileName));
};
// src/pages/apis/users/api-create-user.ts
var api_create_user_exports = /* @__PURE__ */ __exportAll({ POST: () => POST });
var errorResponse = (error, status) => {
	return new Response(JSON.stringify({
		success: false,
		error
	}), {
		status,
		headers: { "Content-Type": "application/json" }
	});
};
var POST = async ({ request }) => {
	let formData;
	try {
		formData = await request.formData();
	} catch {
		return errorResponse("Invalid request data.", 400);
	}
	const userFirstNameInput = formData.get("first_name_input");
	if (!userFirstNameInput?.trim()) return errorResponse("User must have a first name", 400);
	const userFirstNameValidationError = validateUserFirstNameRegex(userFirstNameInput);
	if (userFirstNameValidationError) return errorResponse(userFirstNameValidationError, 400);
	const userLastNameInput = formData.get("last_name_input");
	if (!userLastNameInput?.trim()) return errorResponse("User must have a last name", 400);
	const userLastNameValidationError = validateUserLastNameRegex(userLastNameInput);
	if (userLastNameValidationError) return errorResponse(userLastNameValidationError, 400);
	const userEmail = formData.get("email_input")?.trim() || null;
	if (userEmail) {
		const userEmailValidationError = validateUserEmailRegex(userEmail);
		if (userEmailValidationError) return errorResponse(userEmailValidationError, 400);
	}
	const userPhone = formData.get("phone_input")?.trim() || null;
	if (userPhone) {
		const userPhoneInputValidationError = validateUserPhoneNumberRegex(userPhone);
		if (userPhoneInputValidationError) return errorResponse(userPhoneInputValidationError, 400);
	}
	if (!userEmail && !userPhone) return errorResponse("User must provide an email address or phone number", 400);
	const userImage = formData.get("profile_image_input");
	if (!(userImage instanceof File)) return errorResponse("User must have a valid image.", 400);
	const imageValidationError = validateImageRegex(userImage);
	if (imageValidationError) return errorResponse(imageValidationError, 400);
	const userPasswordInput = formData.get("password_input");
	if (!userPasswordInput?.trim()) return errorResponse("User must have a password", 400);
	const userPasswordInputValidationError = validateUserPasswordRegex(userPasswordInput);
	if (userPasswordInputValidationError) return errorResponse(userPasswordInputValidationError, 400);
	const userRepeatPasswordInput = formData.get("repeat_password_input");
	if (!userRepeatPasswordInput?.trim()) return errorResponse("User must confirm their password", 400);
	const userRepeatPasswordInputValidator = validateUserRepeatPasswordRegex(userRepeatPasswordInput, userPasswordInput);
	if (userRepeatPasswordInputValidator) return errorResponse(userRepeatPasswordInputValidator, 400);
	const userName = `${userFirstNameInput.trim()} ${userLastNameInput.trim()}`;
	try {
		const isUserExisting = await checkIfUserExists(userName, userEmail);
		const isUserExistingValidator = validateUserExistsRegex(isUserExisting);
		if (isUserExistingValidator) return errorResponse(isUserExistingValidator, 409);
	} catch (error) {
		console.error("Error checking existing users:", error);
		return errorResponse("An error occurred while checking existing users.", 500);
	}
	const hashedUserPassword = await bcrypt.hash(userPasswordInput, 12);
	const client = await pool.connect();
	let newUserId;
	let userImagePath = null;
	try {
		await client.query("BEGIN");
		userImagePath = await saveUserImage(userImage);
		const newUser = {
			user_name: userName,
			phone_number: `+220 ${userPhone}`,
			email: userEmail,
			password_hash: hashedUserPassword,
			profile_image: userImagePath
		};
		const userResult = await client.query(`INSERT INTO users
            (
                user_name,
                phone_number,
                email,
                password_hash,
                profile_image
            )
            VALUES($1, $2, $3, $4, $5)
            RETURNING id
            `, [
			newUser.user_name,
			newUser.phone_number,
			newUser.email,
			newUser.password_hash,
			newUser.profile_image
		]);
		if (!userResult.rows[0]?.id) throw new Error("User ID was not returned after insertion.");
		newUserId = userResult.rows[0].id;
		await client.query("COMMIT");
	} catch (error) {
		try {
			await client.query("ROLLBACK");
		} catch (rollbackError) {
			console.error("Error rolling back user creation:", rollbackError);
		}
		if (userImagePath) try {
			await deleteUserImage(userImagePath);
		} catch (imageDeleteError) {
			console.error("Error deleting user image:", imageDeleteError);
		}
		console.error("Error creating user:", error);
		if (typeof error === "object" && error !== null && "code" in error && error.code === "23505") return errorResponse("A user with this username or email already exists.", 409);
		return errorResponse("An error occurred while creating the user.", 500);
	} finally {
		client.release();
	}
	return new Response(JSON.stringify({
		success: true,
		userId: newUserId
	}), {
		status: 201,
		headers: { "Content-Type": "application/json" }
	});
};
// \0virtual:astro:page:src/pages/apis/users/api-create-user@_@ts
var page = () => api_create_user_exports;
export { page };
