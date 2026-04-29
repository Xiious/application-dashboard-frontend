import type { IUser } from "../types/user.types";

export const verifyCredentials = async (
  email: string,
  password: string,
  dbUser: IUser | null,
) => {
  return new Promise((resolve, reject) => {
    // temporaire à retirer
    if (!dbUser) {
      return reject(new Error("Aucun compte trouvé. Veuillez vous inscrire."));
    }

    if (email === dbUser.email && password === dbUser.password) {
      resolve({ success: true, user: dbUser });
    } else {
      reject(new Error("Email ou mot de passe incorrect."));
    }
  });
};
