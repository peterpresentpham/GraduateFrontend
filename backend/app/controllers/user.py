import time
import logging

from jsonschema import ValidationError

from app import model
from app.includes.decorate import get_request_json, authorized
from app.constants.schema import (user_login_schema, user_register_schema)
from app.constants import message, status
from app.includes.validate import validate_schema, filter_schema
from app.includes.response import fail, success
from app.cryptography.security import sha, encode_jwt

LOGGER = logging.getLogger(__name__)


@get_request_json
async def login(request, body):
    """Handle login request by username or email"""
    try:
        validate_schema(body, user_login_schema)
    except ValidationError:
        return fail(message=message.INVALID_CREDENTIAL)

    try:
        user = model.get_user_by_username(body['username'])
        if user is None:
            user = model.get_user_by_email(body['username'])
        if user is None or sha(body['password']) != user['password']:
            return fail(message.INVALID_CREDENTIAL)

        user['last_login'] = time.time()
        model.update_user_last_login(user['id'], time.time())
        data_encrypt = {'id': user['id'], 'email': user['email'], 'username': user['username']}
        access_token = encode_jwt(data_encrypt)
        response = {
            "token": access_token,
            "user": {
                "id": str(user['id']),
                "username": user['username'],
                "email": user['email'],
                "avatar_url": user['avatar_url']
            }
        }
        return success(response)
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
            'avatar_url': 'https://firebasestorage.googleapis.com/v0/b/graduate-4dd37.appspot.com/o/avatar.png?alt=media&token=e41b44ca-6a3b-48c7-ade3-1e8405278f89',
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


@authorized
async def re_authentication(request, user):
    try:
        data = {'id': user['id'], 'email': user['email'], 'username': user['username']}
        access_token = encode_jwt(data)
        response = {
            "token": access_token,
            "user": {
                "id": user['id'],
                "username": user['username'],
                "email": user['email'],
                "avatar_url": user['avatar_url']
            }
        }
        return success(response)
    except Exception as e:
        LOGGER.exception(e)
    return fail(message=message.BAD_REQUEST, status=status.BAD_REQUEST)
