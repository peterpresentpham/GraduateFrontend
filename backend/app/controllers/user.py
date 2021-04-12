mport time
import logging

from jsonschema import ValidationError
from oauth2client import client

from app import model
from app.includes.decorate import get_request_json, authorized
from app.constants.schema import (
    user_login_schema, user_register_schema, update_user_schema, update_user_password_schema
)
from app.constants import message, status
from app.includes.validate import validate_schema, filter_schema
from app.includes.response import fail, success
from app.cryptography.security import sha, encode_jwt

LOGGER = logging.getLogger(__name__)


@get_request_json
async def login(request):
    try:
        return success('123')
    except Exception as e:
        LOGGER.exception(e)
    return fail(message=message.BAD_REQUEST, status=status.BAD_REQUEST)


@get_request_json
async def register(request, body):
    try:
        validate_schema(body, user_register_schema)
    except ValidationError as e:
        return fail(message=e.message)

    try:
        # Check email information
        if model.get_user_by_email(body['email']) is not None:
            return fail(message=message.EMAIL_EXISTS)
        # Check username information
        if model.get_user_by_username(body['username']) is not None:
            return fail(message=message.USERNAME_EXISTS)

        user = model.create_user({
            'username': body['username'],
            'password': sha(body['password']),
            'email': body['email'],
            'active': True,
            'last_login': time.time(),
            'created_at': time.time(),
            'avatar_url': 'https://i.pinimg.com/originals/51/f6/fb/51f6fb256629fc755b8870c801092942.png',
        })
        response = {
            "id": user['id'],
            "username": user['username'],
            "email": user['email'],
            "avatar_url": user['avatar_url'],
            "created_at": user['created_at'],
            "active": user['active']
        }
        return success(response, status=status.CREATED)
    except Exception as e:
        LOGGER.exception(e)
    return fail(message=message.BAD_REQUEST, status=status.BAD_REQUEST)

