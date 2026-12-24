import 'dotenv/config';
import env from 'env-var';
export const config = {
    service: {
        port: env.get('PORT').default(8000).required().asPortNumber(),
    },
    mongo: {
        uri: env.get('MONGO_URI').default('mongodb://localhost').required().asString(),
        usersCollectionName: env.get('USERS_COLLECTION_NAME').default('users').required().asString(),
    },
    Neo4j: {
        uri: env.get('NEO4J_URI').default('bolt://localhost:7687').required().asString(),
        username: env.get('NEO4J_USERNAME').default('neo4j').required().asString(),
        password: env.get('NEO4J_PASSWORD').default('password123').required().asString(),
    },
};
//# sourceMappingURL=config.js.map