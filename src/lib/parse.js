import Parse from "parse";

const appId = process.env.NEXT_PUBLIC_B4A_APP_ID;
const jsKey = process.env.NEXT_PUBLIC_B4A_JS_KEY;

if (typeof window !== "undefined" && appId && jsKey) {
  Parse.initialize(appId, jsKey);
  Parse.serverURL = "https://parseapi.back4app.com";
}

export default Parse;
