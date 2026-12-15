

interface ENV {
    MONGO_URI: string
    REDIS_URI: string
}

function require(key: string): string | never {

    if (process.env[key]) {
        return process.env[key]
    }

    throw new Error(`Environment variable ${key} is missing`)
}

const env: Readonly<ENV> = {
    MONGO_URI: require("MONGO_URI"),
    REDIS_URI: require("REDIS_URI")
}

export default env