from app.controllers.user import *


def setup_routes(app):
    # user
    app.router.add_route('POST', '/v1/login', login)
    app.router.add_route('POST', '/v1/register', register)
    app.router.add_route('GET', '/v1/re-auth', re_authentication)
