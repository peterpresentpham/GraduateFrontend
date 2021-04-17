from json.decoder import JSONDecodeError
import logging

import jwt
import functools

from app import model
from app.constants import status, message
from app.includes.response import fail
from app.cryptography.security import AUTHORIZATION, AUTH_PREFIX, JWT_KEY
from app.exceptions import ApiBadRequest

LOGGER = logging.getLogger(__name__)


def get_request_json(f):
    """Get the request's body before calling the function"""
    @functools.wraps(f)
    async def wrapper(*args, **kwargs):
        try:
            request_json = await args[0].json()
            kwargs.update({"body": request_json})
            return await f(*args, **kwargs)
        except JSONDecodeError:
            raise ApiBadRequest("Request's body must be a JSON object.")
    return wrapper


def authorized(f):
    """Authenticate before calling the function"""
    @functools.wraps(f)
    async def wrapper(*args, **kwargs):
        try:
            prefix, access_token = args[0].headers.get(AUTHORIZATION).split(' ')
            if prefix != AUTH_PREFIX:
                return fail(message=message.INVALID_TOKEN, status=status.UNAUTHORIZED)
        except (ValueError, AttributeError):
            return fail(message=message.INVALID_TOKEN, status=status.UNAUTHORIZED)
        try:
            token = jwt.decode(access_token, JWT_KEY, algorithms=["HS256"])
        except jwt.ExpiredSignatureError:
            return fail(message=message.TOKEN_EXPIRED, status=status.UNAUTHORIZED)
        except jwt.InvalidTokenError:
            return fail(message=message.INVALID_TOKEN, status=status.UNAUTHORIZED)
        user = model.get_user_by_id(token["id"])
        if user is None:
            return fail(message=message.INVALID_TOKEN, status=status.UNAUTHORIZED)
        kwargs.update({"user": user})
        return await f(*args, **kwargs)
    return wrapper


def acl_required(views, ignore_views=None):
    def acl_required_(f):
        @functools.wraps(f)
        async def wrapper(*args, **kwargs):
            try:
                user = kwargs.get('user', {})
                roles = user.get('role', role.USER)

                permit = True
                for r in views:
                    if r not in roles:
                        permit = False
                        break
                if not permit:
                    return fail(message=message.PERMISSION_DENIES, status=status.FORBIDDEN)

                ignore = False
                if ignore_views is not None:
                    for r in ignore_views:
                        if r in roles:
                            ignore = True
                            break
                if ignore:
                    return fail(message=message.PERMISSION_DENIES, status=status.FORBIDDEN)
            except Exception as e:
                LOGGER.exception(e)
            return await f(*args, **kwargs)
        return wrapper
    return acl_required_
