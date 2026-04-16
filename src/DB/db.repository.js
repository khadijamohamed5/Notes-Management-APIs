
export class DBRepository {
    model ;  
    constructor(myModel){
        this.model = myModel
    }

    async create(item){
        return await this.model.create(item)
    }
    async update(filter, update, options = {}){
        const opts = { returnDocument: "after", ...options };
        return await this.model.findOneAndUpdate(filter, { $set : update }, opts)
    }
    async updateMany(filter, update) {
        return await this.model.updateMany(filter, { $set: update });
    }
    async replace(filter, data, options = {}) {
        const opts = { returnDocument: "after", ...options };
        return await this.model.findOneAndReplace(filter, data, opts);
    }
    async deleteOneAndReturn(filter, options = {}) {
        return await this.model.findOneAndDelete(filter, options);
    }
    async getOne(filter){
        return await this.model.findOne(filter)
    }
    async getAll(filter){
        return await this.model.find(filter)
    }
    async aggregate(pipline){
        return await this.model.aggregate(pipline)
    }
    async find(filter, options = {}) {
        const { sort = {}, skip = 0, limit = 10 } = options;
    
        return await this.model
            .find(filter)
            .sort(sort)
            .skip(skip)
            .limit(limit);
    }
}
