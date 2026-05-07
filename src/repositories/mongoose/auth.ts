import { IUser } from '../../interfaces';
import { User } from '../../models';
import { BaseRepository } from './base';

export class AuthRepository extends BaseRepository<IUser> {
	constructor() {
		super(User);
	}
}
