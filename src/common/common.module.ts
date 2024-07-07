import { UsersRepository } from '@modules/users/repository/users.repository';
import { Global, Module } from '@nestjs/common';
@Global()
@Module({
  providers: [UsersRepository],
})
export class CommonModule {}
