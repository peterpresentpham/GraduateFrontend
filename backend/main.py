from aiohttp import web
from aiohttp_middlewares import cors_middleware
from aiohttp_middlewares.cors import DEFAULT_ALLOW_HEADERS

from app.router import setup_routes


ALLOW_HEADERS = DEFAULT_ALLOW_HEADERS + ("language",)


async def start_app():
    app = web.Application(client_max_size=20 * 1024 ** 2)
    setup_routes(app)
    return app
