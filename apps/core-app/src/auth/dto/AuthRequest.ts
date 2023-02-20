import { User } from '../../users/entities/user.entity';

export interface AuthRequest {
  user: User;
}
