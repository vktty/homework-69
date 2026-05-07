import { ITask } from '../../interfaces';
import { Task } from '../../models';
import { BaseRepository } from './base';

export class TaskRepository extends BaseRepository<ITask> {
	constructor() {
		super(Task);
	}
	public async updateTaskWorkflow(
		id: string,
		data: Pick<ITask, 'workflow'>,
	): Promise<ITask> {
		const result = await this.model
			.findOneAndUpdate({ id }, data, {
				returnDocument: 'after',
			})
			.lean();

		return result as ITask;
	}
}
