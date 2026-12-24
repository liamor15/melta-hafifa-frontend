//import { DocumentNotFoundError } from '../../utils/errors.js';
import { IUnits } from "./interface.js";
import { driver } from "../../utils/neo4j.js";
import { randomUUID } from "node:crypto";
//import { logger } from "../../utils/logger/index.js";
// import { config } from "../../config.js";

// const { Neo4j } = config;

export class UnitsManager {
  static async getAll() {
    const session = driver.session();

    const results = await session.executeRead (tx => tx.run("MATCH (u:Unit) RETURN u"))
    const allUnits = results.records.map( record => record.get("u").properties);

    await session.close()
    return allUnits
  }

  static async getById(_id: string) {
    //TODO: Add get by id request logic in neo4j
  }

  static async createOne(body: IUnits) {
    const session = driver.session();
    const id = randomUUID();
    const result = await session.executeWrite((tx) =>
      tx.run(
        "MERGE (u:Unit {id: $id, name: $name , isActive: $isActive, createdAt: $createdAt }) RETURN u",
        {
          id,
          name: body.name,
          isActive: body.isActive,
          createdAt: body.createdAt,
        },
      ),
    );

    //const createdUnit = result.records[0]?.get("u").properties;
    await session.close();
    return result;
  }

  static async updateOne(_id: string, _update: Partial<IUnits>) {
    //TODO: Add get by id request logic in neo4j
  }

  static async deleteOne(_id: string) {
    //TODO: Add get by id request logic in neo4j
  }
}
