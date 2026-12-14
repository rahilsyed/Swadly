import { MongooseCache } from '../interfaces/mongoConfig';

export const cached: MongooseCache = global.mongooseCache ?? {
    conn: null,
    promise: null,
};
