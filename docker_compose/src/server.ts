import app from './app/app.js'
import { connectToDb } from './config/db.js'
import { redis } from './config/redis.js';

await connectToDb();

redis.connect();

app.listen(3000, () => {
    console.log('Server is running on port 3000')
})