import Constants from '../../constants.js';

import BaseRoute from '@thzero/library_server_fastify/routes/index.js';

class CleanupRoute extends BaseRoute {
	constructor(prefix) {
		super(prefix ? prefix : '');
	}

	async init(injector, app, config) {
		await super.init(injector, app, config);
		this._inject(app, injector, Constants.InjectorKeys.SERVICE_CLEANUP, Constants.InjectorKeys.SERVICE_CLEANUP);
	}

	get id() {
		return 'app';
	}

	_initializeRoutes(router) {
		router.get(this._join('/cleanup'),
			{
				// Maintenance: rewrites whole collections, so admins only.
				preHandler: router.auth([
					router.authenticationDefault,
					router.authorizationDefault
				],
				{
					roles: [ 'admin' ]
				}),
			},
			// eslint-disable-next-line
			async (request, reply) => {
				const response = (await router[Constants.InjectorKeys.SERVICE_CLEANUP].cleanup(request.correlationId)).check(request);
				return this._jsonResponse(reply, response);
			}
		);
	}
}

export default CleanupRoute;
