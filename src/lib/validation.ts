export interface ProfileInput {
  name: string;
  email: string;
}

export function validateProfile(input: ProfileInput): Partial<Record<keyof ProfileInput, string>> {
  const errors: Partial<Record<keyof ProfileInput, string>> = {};
  const name = input.name.trim();
  if (!name) errors.name = "Please tell us your name.";
  else if (name.length > 40) errors.name = "Please keep your name under 40 characters.";
  const email = input.email.trim();
  if (email) {
    if (email.length > 255 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      errors.email = "That email doesn't look quite right.";
  }
  return errors;
}
