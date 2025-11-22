import { auth } from "~/lib/auth";
import { toNuxtHandler } from "better-auth/nuxt";

export default toNuxtHandler(auth);