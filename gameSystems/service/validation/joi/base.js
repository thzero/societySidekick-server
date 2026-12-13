import Joi from 'joi';

import SharedConstants from '../../../../common/constants.js';

import JoiValidationService from '../../../../service/validation/joi/index.js';

class BaseGameSystemValidationService extends JoiValidationService {
	// Was ([A]*)*, which backtracks exponentially on a near-miss (ReDoS).
	_scenarioNumber = Joi.string().trim()
		.max(10)
		.regex(/^[a-zA-Z0-9 ]*$/)
		.min(1);
	_scenarioParticipant = Joi.string().trim().valid(...Object.values(SharedConstants.ScenarioParticipants));
	_scenarioStatus = Joi.string().trim().valid(...Object.values(SharedConstants.ScenarioStatus));
	_scenarioSuccessResults = Joi.object({
		id: Joi.number().min(1).max(99).required(),
		description: this._description.required()
	});
	_scenarioSuccessResultsSeparator = Joi.string()
		.regex(/^[ ,/-]*$/)
		.allow(null).allow('');
}

export default BaseGameSystemValidationService;
