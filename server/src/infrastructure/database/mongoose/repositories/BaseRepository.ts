import type { Model } from 'mongoose';

export class BaseRepository<TDocument> {
    constructor(
        protected readonly model: Model<TDocument>,
    ) {}

    protected async findDocumentById(
        id: string,
    ): Promise<TDocument | null> {
        return this.model.findById(id);
    }

    protected async findAllDocuments(): Promise<TDocument[]>{
        return this.model.find();
    }

    protected async deleteDocumentById(
        id: string,
    ): Promise<void> {
        await this.model.findByIdAndDelete(id);
    }
}