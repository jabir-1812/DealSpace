import type { EmailVerification } from '../../../../domain/entities/EmailVerification.js';
import type { IEmailVerificationRepository } from '../../../../domain/repositories/IEmailVerificationRepository.js';
import { EmailVerificationMapper } from '../mappers/emailVerficationMapper.js';
import { EmailVerificationModel, type IEmailVerification } from '../models/EmailVerificationModel.js';
import { BaseRepository } from './BaseRepository.js';

export class EmailVerificationRepository 
    extends BaseRepository<IEmailVerification>
    implements IEmailVerificationRepository {

        constructor(){
            super(EmailVerificationModel)
        }
    async create(data: EmailVerification): Promise<EmailVerification> {
        const verification = await EmailVerificationModel.create(data);

        return EmailVerificationMapper.toDomain(verification)
    }

    async findByUserId(userId: string): Promise<EmailVerification | null> {
        const emailVerificationDoc = await EmailVerificationModel.findOne({
            userId,
        });

        if (!emailVerificationDoc) {
            return null;
        }

        return EmailVerificationMapper.toDomain(emailVerificationDoc);
    }

    async updateAttempts(userId: string, attempts: number): Promise<void> {
        await EmailVerificationModel.updateOne(
            { userId },
            { $set: { attempts } },
        );
    }

    async deleteByUserId(userId: string): Promise<void> {
        await EmailVerificationModel.deleteOne({ userId });
    }

    async updateById(
        id: string,
        data: Omit<EmailVerification, 'id' | 'userId'>,
    ): Promise<void> {
        console.log('repo updated doc:', data);
        console.log('repo id:', id);
        const result = await EmailVerificationModel.findByIdAndUpdate(
            id,
            { $set: { ...data } },
            {
                new: true,
            },
        );

        console.log('update result: ', result);
    }
}
