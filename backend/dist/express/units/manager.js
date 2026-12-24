import { driver } from "../../utils/neo4j.js";
import { randomUUID } from "node:crypto";
export class UnitsManager {
    static async getAll() {
        const session = driver.session();
        const results = await session.executeRead(tx => tx.run("MATCH (u:Unit) RETURN u"));
        const allUnits = results.records.map(record => record.get("u").properties);
        await session.close();
        return allUnits;
    }
    static async getById(_id) {
    }
    static async createOne(body) {
        const session = driver.session();
        const id = randomUUID();
        const result = await session.executeWrite((tx) => tx.run("MERGE (u:Unit {id: $id, name: $name , isActive: $isActive, createdAt: $createdAt }) RETURN u", {
            id,
            name: body.name,
            isActive: body.isActive,
            createdAt: body.createdAt,
        }));
        await session.close();
        return result;
    }
    static async updateOne(_id, _update) {
    }
    static async deleteOne(_id) {
    }
}
//# sourceMappingURL=manager.js.map