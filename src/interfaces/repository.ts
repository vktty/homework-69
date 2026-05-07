import { ITask } from './task';

export interface IRepository<M extends { id: string }> {
	findAll(): Promise<M[]>;
	findByQuery(query: Partial<M>): Promise<M[]>;
	findById(id: string): Promise<M>;
	create(data: M): Promise<M>;
	createMany(data: M[]): Promise<M[]>;
	update(id: string, data: Partial<M>): Promise<M>;
	delete(id: string): Promise<void>;
	deleteAllTasks(query: Partial<M>): Promise<void>;
	aggregate(pipeline: any[]): Promise<M[]>;
}

export interface ITaskRepository extends IRepository<ITask> {
	updateTaskWorkflow(
		id: string,
		data: Pick<ITask, 'workflow'>,
	): Promise<ITask>;
}

export interface MongoBdOptions {
	uri: string;
	name: string;
	user: string;
	password: string;
}

export interface MongooseOptions {
	uri: string;
	name: string;
	user: string;
	password: string;
}
