import { IRoleResponse } from '../../roles/interfaces/roles.interface';

export interface ICompetenceResponse {
  id: number;
  name: string;
  role: IRoleResponse;
  itemCompetences: Array<any>;
}
