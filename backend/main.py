from aiohttp import web
from aiohttp_middlewares import cors_middleware
from aiohttp_middlewares.cors import DEFAULT_ALLOW_HEADERS

from app.router import setup_routes
from app.middlewares import message_mapping_middleware


ALLOW_HEADERS = DEFAULT_ALLOW_HEADERS + ("language",)


async def start_app():
    app = web.Application(
        client_max_size=20 * 1024 ** 2,
        middlewares=[
            cors_middleware(allow_all=True, allow_headers=ALLOW_HEADERS),
            message_mapping_middleware
        ])
    setup_routes(app)
    return app
