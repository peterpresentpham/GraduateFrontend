import time
import logging

from jsonschema import ValidationError

from app import model
from app.includes.decorate import get_request_json, authorized, acl_required
from app.constants.schema import (user_login_schema, user_register_schema, add_admin_schema)
from app.constants import message, status, role
from app.includes.utils import user_info_response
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
        return fail(message=message.INVALID_CREDENTIAL, status=status.BAD_REQUEST)

    try:
        user = model.get_user_by_username(body['username'], active='all')
        if user is None:
            user = model.get_user_by_email(body['username'], active='all')
        if user is None or sha(body['password']) != user['password']:
            return fail(message.INVALID_CREDENTIAL)
        if not user['active']:
            return fail(message=message.INACTIVE, status=status.BAD_REQUEST)

        user['last_login'] = time.time()
        model.update_user_last_login(user['id'], time.time())
        data_encrypt = {'id': user['id'], 'email': user['email'], 'username': user['username'], 'role': user['role']}
        access_token = encode_jwt(data_encrypt)
        response = {
            "token": access_token,
            "user": user_info_response(user, ['username'])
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
        return fail(message=e.message, status=status.BAD_REQUEST)

    try:
        # Check email information
        if model.get_user_by_email(body['email'], active='all') is not None:
            return fail(message=message.EMAIL_EXISTS)
        # Check username information
        if model.get_user_by_username(body['username'], active='all') is not None:
            return fail(message=message.USERNAME_EXISTS)

        _role = ''
        if body['role'] == 'teacher':
            _role = role.TEACHER
        else:
            _role = role.STUDENT

        user = model.create_user({
            'username': body['username'],
            'password': sha(body['password']),
            'email': body['email'],
            'active': True,
            'role': _role,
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


@get_request_json
async def register_with_admin(request, body):
    try:
        validate_schema(body, user_register_schema)
    except ValidationError as e:
        return fail(message=e.message, status=status.BAD_REQUEST)

    try:
        # Check email information
        if model.get_user_by_email(body['email'], active='all') is not None:
            return fail(message=message.EMAIL_EXISTS)
        # Check username information
        if model.get_user_by_username(body['username'], active='all') is not None:
            return fail(message=message.USERNAME_EXISTS)

        user = model.create_user({
            'username': body['username'],
            'password': sha(body['password']),
            'email': body['email'],
            'active': True,
            'role': role.ADMIN,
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
async def user_profile(request, user):
    try:
        user_info = model.get_user_by_id(user["id"])
        if user_info is None:
            return fail(message=message.INVALID_TOKEN, status=status.UNAUTHORIZED)

        sensitive_fields = ['password']
        for field in sensitive_fields:
            if field in user_info:
                user_info.pop(field)

        fields = request.rel_url.query.get('fields')
        if fields:
            fields = fields.split(',')
            response = {}
            for field in fields:
                if field in user_info:
                    response[field] = user_info.get(field)
            return success(user_info_response(response, fields))
        return success(user_info_response(user_info))
    except Exception as e:
        LOGGER.exception(e)
    return fail(message=message.BAD_REQUEST, status=status.BAD_REQUEST)


@authorized
async def re_authentication(request, user):
    try:
        user = model.get_user_by_id(user["id"])
        if user is None:
            return fail(message=message.INVALID_TOKEN, status=status.UNAUTHORIZED)

        data = {'id': user['id'], 'email': user['email'], 'username': user['username'], 'role': user['role']}
        access_token = encode_jwt(data)
        response = {
            "token": access_token,
            "user": user_info_response(user)
        }
        return success(response)
    except Exception as e:
        LOGGER.exception(e)
    return fail(message=message.BAD_REQUEST, status=status.BAD_REQUEST)


@authorized
async def delete_user(request, user):
    try:
        result_delete = model.delete_user(user["id"])
        if result_delete:
            return success()
        return fail(message=message.DO_NOT_DELETE_USER)
    except Exception as e:
        LOGGER.exception(e)
    return fail(message=message.BAD_REQUEST, status=status.BAD_REQUEST)
