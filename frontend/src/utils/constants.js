const server = import.meta.env.VITE_SERVER;

// Auth
const authUrl = `${server}/api/auth`;

export const auth_signIn = `${authUrl}/signIn`;
export const auth_signUp = `${authUrl}/signUp`;
export const auth_getToken = `${authUrl}/getToken`;
export const auth_getUserData = `${authUrl}/getUserData`;
export const auth_signOut = `${authUrl}/signOut`;

// Profile
const profileUrl = `${server}/profile`;

export const profile_update = `${profileUrl}/updateProfile`;

// contacts
const contactUrl = `${server}/contacts`;

export const contact_search = `${contactUrl}/search`;

// messages
const messageUrl = `${server}/messages`;

export const specific_messages = `${messageUrl}/getSelectedMessages`;
export const front_messages = `${messageUrl}/getFrontContacts`; 