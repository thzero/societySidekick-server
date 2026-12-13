import AppMongoRepository from './app.js';

class EquipmentMongoRepository extends AppMongoRepository {
	async search(correlationId, gameSystemId, search) {
		const collection = await this._getCollectionEquipment(correlationId);
		const response = this._initResponse(correlationId);
		// The name is user input, so it is matched literally: escaping keeps it from
		// being run as a pattern (regex injection, ReDoS).
		const name = String(search.name).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
		response.results = await this._fetchExtract(correlationId, collection, { $and: [ { 'name': { $regex: new RegExp(name, 'i') } }, { 'gameSystemId' : gameSystemId } ] }, this._initResponseExtract(correlationId));
		return response;
	}
}

export default EquipmentMongoRepository;
