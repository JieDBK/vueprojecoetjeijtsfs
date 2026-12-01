export interface CreateUserDto {
  name: string;
  email: string;
  password: string;
}

export interface LoginUserDto {
  email: string;
  password: string;
}

export interface UserResponseDto {
  id: number;
  name: string;
  email: string;
  role: string;
  //note: no password_hash!
}

export interface UpdateUserDto {
    name: string
    email: string
}

export function validateCreateUser(dto: any): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];

  // Check if name exists and is a string
  if (!dto.name || typeof dto.name !== "string") {
    errors.push("Name is required and must be a string");
  } else if (dto.name.length < 2) {
    errors.push("Name must be at least 2 characters long");
  }

  if (!dto.email || typeof dto.email !== "string") {
    errors.push("Email is required and must be a string");
  } else if (!dto.email.includes("@")) {
    errors.push("Email must contain an @ symbol");
  }

  if (!dto.password || typeof dto.password !== "string") {
    errors.push("Password is required and must be a string");
  } else if (dto.password.length < 6) {
    errors.push("Password must be at least 6 characters long");
  }

  return {
    isValid: errors.length === 0,
    errors: errors,
  };
}

export function validateLoginUser(dto: any): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (typeof dto !== "object" || dto === null || Array.isArray(dto)) {
    return {
      isValid: false,
      errors: ["Login request must be an object"],
    };
  }

  const body = dto as { email?: unknown; password?: unknown };

  if (!body.email || typeof body.email !== "string") {
    errors.push("Email is required and must be a string");
  }

  if (!body.password || typeof body.password !== "string") {
    errors.push("Password is required and must be a string");
  }

  return {
    isValid: errors.length === 0,
    errors: errors,
  };
}

export function validateUpdateUser(dto: any): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];

  // Check if name exists and is a string
  if (!dto.name || typeof dto.name !== "string") {
    errors.push("Name is required and must be a string");
  } else if (dto.name.length < 2) {
    errors.push("Name must be at least 2 characters long");
  }

  if (!dto.email || typeof dto.email !== "string") {
    errors.push("Email is required and must be a string");
  } else if (!dto.email.includes("@")) {
    errors.push("Email must contain an @ symbol");
  }

  return {
    isValid: errors.length === 0,
    errors: errors,
  };
}

