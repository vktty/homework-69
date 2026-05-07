import mongoose, { Model } from 'mongoose';
import { IRepository, MongooseOptions } from '../../interfaces';

export abstract class BaseRepository<
	M extends { id: string },
> implements IRepository<M> {
	protected readonly model: Model<M>;
	constructor(model: Model<M>) {
		this.model = model;
	}

	public async findAll(): Promise<M[]> {
		const result = await this.model.find().lean();
		return result as M[];
	}

	public async findByQuery(query: mongoose.QueryFilter<M>): Promise<M[]> {
		const result = await this.model.find(query).lean();
		return result as M[];
	}

	public async findById(id: string): Promise<M> {
		const result = await this.model.findOne({ id }).lean();
		return result as M;
	}

	public async create(data: Partial<M>): Promise<M> {
		const result = await this.model.create(data);
		return result.toObject() as M;
	}

	public async createMany(data: Partial<M>[]): Promise<M[]> {
		const result = await this.model.create(data);
		return result.map((res) => res.toObject() as M);
	}

	public async update(id: string, data: Partial<M>): Promise<M> {
		const result = await this.model
			.findOneAndUpdate({ id }, data, {
				returnDocument: 'after',
			})
			.lean();
		return result as M;
	}

	public async delete(id: string): Promise<any> {
		await this.model.deleteOne({ id });
	}

	public async deleteAllTasks(query: Partial<M>): Promise<void> {
		await this.model.deleteMany(query);
	}

	public async aggregate(pipeline: any[]): Promise<M[]> {
		const result = await this.model.aggregate(pipeline);
		return result as M[];
	}
}

export const connect = async (options: MongooseOptions) => {
	const uri = options.uri
		.replace('{{user}}', encodeURIComponent(options.user))
		.replace('{{password}}', encodeURIComponent(options.password));

	return mongoose.connect(uri, {
		dbName: options.name,
	});
};

export const getClient = () => {
	return mongoose.connection.getClient();
};

export const getDb = () => {
	return mongoose.connection.db;
};
