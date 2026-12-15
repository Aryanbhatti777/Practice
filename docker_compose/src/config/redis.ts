import {Redis} from "ioredis";
import env from "./env.js";

export const redis = new Redis(env.REDIS_URI)

redis.once('connect', () => {
    console.log("Connected to redis")
})

redis.on('connecting', () => {
    console.log("Connecting to Redis...")
})

redis.on('error', () => {
    console.log("error in redis")
})