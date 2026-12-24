import neo4j from "neo4j-driver";
import { config } from "../config.js";
const { Neo4j } = config;
export const driver = neo4j.driver(Neo4j.uri, neo4j.auth.basic(Neo4j.username, Neo4j.password));
export default driver;
//# sourceMappingURL=neo4j.js.map