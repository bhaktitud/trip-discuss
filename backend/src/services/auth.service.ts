import bcrypt from 'bcryptjs';
import { ApiError } from '../errors/api-error';
import { userRepository } from '../repositories/user.repository';
import { signJwt } from '../utils/jwt';

class AuthService {
  async register(input: { email: string; password: string }) {
    const existingUser = await userRepository.findByEmail(input.email);
    if (existingUser) {
      throw new ApiError(409, 'Email already registered');
    }

    const adminCount = await userRepository.countAdmins();
    const role = adminCount === 0 ? 'admin' : 'user';

    const hashedPassword = await bcrypt.hash(input.password, 10);
    const user = await userRepository.create({ email: input.email, password: hashedPassword, role });

    return { user: { id: user.id, email: user.email, role: user.role }, token: signJwt({ sub: user.id, email: user.email, role: user.role }) };
  }

  async login(input: { email: string; password: string }) {
    const user = await userRepository.findByEmail(input.email);
    if (!user) {
      throw new ApiError(401, 'Invalid credentials');
    }

    const isValid = await bcrypt.compare(input.password, user.password);
    if (!isValid) {
      throw new ApiError(401, 'Invalid credentials');
    }

    return { user: { id: user.id, email: user.email }, token: signJwt({ sub: user.id, email: user.email, role: user.role }) };
  }
}

export const authService = new AuthService();
