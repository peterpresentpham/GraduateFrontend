from app.controllers.user import *
from app.controllers.develop import *
from app.controllers.publucations import *


def setup_routes(app):
    # user
    app.router.add_route('POST', '/v1/login', login)
    app.router.add_route('POST', '/v1/register', register)
    app.router.add_route('POST', '/v1/register-admin', register_with_admin)
    app.router.add_route('GET', '/v1/user/profile', user_profile)
    app.router.add_route('GET', '/v1/re-auth', re_authentication)
    app.router.add_route('DELETE', '/v1/user', delete_user)

    # publication
    app.router.add_route('POST', '/v1/publication', add_publication)
    app.router.add_route('POST', '/v1/exist-publication', add_exist_publication)

    # develop
    app.router.add_route('POST', '/v1/develop/add-user', add_user)
    app.router.add_route('POST', '/v1/develop/add-publications', add_publications)
