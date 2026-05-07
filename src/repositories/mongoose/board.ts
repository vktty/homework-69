import { IBoard } from '../../interfaces';
import { Board } from '../../models';
import { BaseRepository } from './base';

export class BoardRepository extends BaseRepository<IBoard> {
	constructor() {
		super(Board);
	}
}
