import { User } from '../../modules/users/entities/user.entity';

export interface AuthRequest {
  user: User;
}
