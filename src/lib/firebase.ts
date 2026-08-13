import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, signInWithPopup, GoogleAuthProvider, onAuthStateChanged, User, Auth } from "firebase/auth";
import firebaseConfig from "../../firebase-applet-config.json";

// Initialize Firebase App only once
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
export const auth: Auth = getAuth(app);

const provider = new GoogleAuthProvider();
// Add Blogger scope
provider.addScope("https://www.googleapis.com/auth/blogger");

// Cache the access token in memory or sessionStorage
let cachedAccessToken: string | null = null;
let isSigningIn = false;

// Store in sessionStorage to persist across page refreshes since HMR is disabled, but can be cleared on logout
const STORAGE_KEY_TOKEN = "s2b_blogger_access_token";
const STORAGE_KEY_USER_INFO = "s2b_blogger_user_info";

// Load cached token from sessionStorage on startup
try {
  cachedAccessToken = sessionStorage.getItem(STORAGE_KEY_TOKEN);
} catch (e) {
  console.error("sessionStorage is not accessible", e);
}

export const initAuth = (
  onAuthSuccess?: (user: User, token: string) => void,
  onAuthFailure?: () => void
) => {
  return onAuthStateChanged(auth, async (user: User | null) => {
    if (user) {
      if (cachedAccessToken) {
        if (onAuthSuccess) onAuthSuccess(user, cachedAccessToken);
      } else if (!isSigningIn) {
        cachedAccessToken = null;
        if (onAuthFailure) onAuthFailure();
      }
    } else {
      cachedAccessToken = null;
      try {
        sessionStorage.removeItem(STORAGE_KEY_TOKEN);
        sessionStorage.removeItem(STORAGE_KEY_USER_INFO);
      } catch (e) {}
      if (onAuthFailure) onAuthFailure();
    }
  });
};

export const googleSignIn = async (): Promise<{ user: User; accessToken: string } | null> => {
  try {
    isSigningIn = true;
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error("Failed to get access token from Firebase Auth");
    }

    cachedAccessToken = credential.accessToken;
    try {
      sessionStorage.setItem(STORAGE_KEY_TOKEN, cachedAccessToken);
      sessionStorage.setItem(STORAGE_KEY_USER_INFO, JSON.stringify({
        displayName: result.user.displayName,
        email: result.user.email,
        photoURL: result.user.photoURL,
      }));
    } catch (e) {}
    
    return { user: result.user, accessToken: cachedAccessToken };
  } catch (error: any) {
    console.error("Sign in error:", error);
    throw error;
  } finally {
    isSigningIn = false;
  }
};

export const getAccessToken = (): string | null => {
  if (!cachedAccessToken) {
    try {
      cachedAccessToken = sessionStorage.getItem(STORAGE_KEY_TOKEN);
    } catch (e) {}
  }
  return cachedAccessToken;
};

export const logoutBlogger = async () => {
  await auth.signOut();
  cachedAccessToken = null;
  try {
    sessionStorage.removeItem(STORAGE_KEY_TOKEN);
    sessionStorage.removeItem(STORAGE_KEY_USER_INFO);
  } catch (e) {}
};
