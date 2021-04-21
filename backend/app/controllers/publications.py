import time
import logging

from jsonschema import ValidationError

from app import model
from app.includes.decorate import get_request_json, authorized, acl_required
from app.constants.schema import add_publication
from app.constants import message, status, role
from app.includes.utils import user_info_response
from app.includes.validate import validate_schema, filter_schema
from app.includes.response import fail, success
from app.cryptography.security import sha, encode_jwt

LOGGER = logging.getLogger(__name__)


@authorized
@get_request_json
async def add_publication(request, body, user):
    try:
        validate_schema(body, add_publication)
    except ValidationError:
        return fail(message=message.INVALID_CREDENTIAL, status=status.BAD_REQUEST)

    try:
        user = model.get_user_by_id(user["id"])
        if user is None:
            return fail(message=message.INVALID_TOKEN, status=status.UNAUTHORIZED)

        publication_check = model.get_publication_by_filter({'title': body.title, 'mainAuthor': body.mainAuthor,
                                                             'conference': body.conference})
        if publication_check is not None:
            return success(message.EXISTING_PUBLICATION, status.OK)

        user = model.create_publication(body, user['id'])
        if user is None:
            return fail(message=message.BAD_REQUEST)
        return success(user_info_response(user))
    except Exception as e:
        LOGGER.exception(e)
    return fail(message=message.BAD_REQUEST, status=status.BAD_REQUEST)


@get_request_json
@authorized
async def add_exist_publication(request, body, user):
    try:
        user = model.get_user_by_id(user["id"])
        if user is None:
            return fail(message=message.INVALID_TOKEN, status=status.UNAUTHORIZED)

        publication = model.get_publication_by_id(body['id'])
        if publication is None:
            return fail(message=message.NOT_FOUND_PUBLICATION)
        user = model.add_exist_publication(body['id'], user['id'])
        if user is None:
            return fail(message=message.BAD_REQUEST)
        return success(user_info_response(user))
    except Exception as e:
        LOGGER.exception(e)
    return fail(message=message.BAD_REQUEST, status=status.BAD_REQUEST)
