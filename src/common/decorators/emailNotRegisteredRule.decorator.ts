import { UsersRepository } from '../../modules/users/repository/users.repository';
import {
  registerDecorator,
  ValidationOptions,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';

@ValidatorConstraint({ async: true })
export class IsEmailNotRegistered implements ValidatorConstraintInterface {
  constructor(private readonly userRepository: UsersRepository) {}

  validate(email: any) {
    return this.userRepository.findOneByEmail({ email }).then((user) => {
      return user === undefined;
    });
  }
}

export function EmailNotRegisteredRule(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      constraints: [],
      validator: IsEmailNotRegistered,
    });
  };
}
