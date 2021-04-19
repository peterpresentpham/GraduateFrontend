import time
import logging

from jsonschema import ValidationError

from app import model
from app.includes.decorate import get_request_json, authorized
from app.constants.schema import (add_publication, add_list_publications)
from app.constants import message, status, role
from app.includes.utils import user_info_response
from app.includes.validate import validate_schema, filter_schema
from app.includes.response import fail, success

from app.cryptography.security import sha, encode_jwt

LOGGER = logging.getLogger(__name__)


@get_request_json
async def add_user(request, body):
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

        body['password'] = sha(body['password'])
        body['last_login'] = time.time()
        body['created_at'] = time.time()
        body['avatar_url'] = 'https://firebasestorage.googleapis.com/v0/b/graduate-4dd37.appspot.com/o/avatar.png?alt=media&token=e41b44ca-6a3b-48c7-ade3-1e8405278f89'

        user = model.create_user(body)
        return success(user, status=status.CREATED)
    except Exception as e:
        LOGGER.exception(e)
    return fail(message=message.BAD_REQUEST, status=status.BAD_REQUEST)


@get_request_json
async def add_publications(requests, body):
    try:
        validate_schema(body, add_list_publications)
    except ValidationError as e:
        return fail(message=e.message)
    try:
        list_publications = body['publications']
        list_publication_names = [t['title'] for t in list_publications]
        publications_created = model.get_publications_by_list_names(list_publication_names)

        # check publication exist
        if publications_created and len(publications_created) > 0:
            return fail(message=message.EXISTING_PUBLICATION,
                        data={'publication_names': list(set([t['publicationName'] for t in publications_created]))})
        # add publications to db
        publications = model.bulk_create_publication(list_publications)
        if publications is not None:
            return success(publications, status=status.CREATED)
    except Exception as e:
        LOGGER.exception(e)
    return fail(message=message.BAD_REQUEST, status=status.BAD_REQUEST)
