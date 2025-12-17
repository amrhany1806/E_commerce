import { Model, ProjectionType, QueryFilter, QueryOptions, UpdateQuery } from "mongoose";

export class AbstractRepository<T> {
    constructor(private readonly model: Model<T>) { }

    public async create(item: Partial<T>) {
        const doc = new this.model(item)
        return doc.save();
    }

    public async getOne(filter: QueryFilter<T>, projection?: ProjectionType<T>, options?: QueryOptions) {
        return this.model.findOne(filter, projection, options)
    }
    public async updateOne(filter: QueryFilter<T>, updateQuery?: UpdateQuery<T>, options?: QueryOptions) {
        return this.model.findOneAndUpdate(filter, updateQuery, options)
    }
    public async GetAll(filter: QueryFilter<T>, updateQuery?: UpdateQuery<T>, options?: QueryOptions, query?: any,) {
        let limit = query.limit as number;
        let skip = query.page * (limit - 1);

        return this.model.findOneAndUpdate(filter, updateQuery, options)
    }
}