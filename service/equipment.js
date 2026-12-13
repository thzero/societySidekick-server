import Constants from '../constants.js';

import Service from '@thzero/library_server/service/index.js';

class EquipmentService extends Service {
	constructor() {
		super();

		this._repositoryEquipment = null;
	}

	async init(injector) {
		await super.init(injector);

		this._repositoryEquipment = this._injector.getService(Constants.InjectorKeys.REPOSITORY_EQUIPMENT);
	}

	async search(correlationId, gameSystemId, search) {
		const validationGameSystemIdResponse = this._validateId(correlationId, gameSystemId, 'gameSystemId');
		if (this._hasFailed(validationGameSystemIdResponse))
			return validationGameSystemIdResponse;

		const validationSearchResponse = this._serviceValidation.check(correlationId, this._serviceValidation.equipmentSearchSchema, search, null, 'equipment');
		if (this._hasFailed(validationSearchResponse))
			return validationSearchResponse;

		const respositoryResponse = await this._repositoryEquipment.search(correlationId, gameSystemId, validationSearchResponse.results);
		return respositoryResponse;
	}
}

export default EquipmentService;
