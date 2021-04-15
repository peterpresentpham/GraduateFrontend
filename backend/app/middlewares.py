import logging

from aiohttp import web
from aiohttp.web_response import json_response, Response

from app.constants.message import get_message
from app.exceptions import MessageMappingException


LOGGER = logging.getLogger(__name__)


@web.middleware
async def message_mapping_middleware(request, handler):
    """
    The middleware will map the message id in response to the message
    corresponding to the language specified in request header.
    """
    lang = request.headers.get("Language", 'vi')
    response = await handler(request)
    if type(response) is Response:
        return response

    try:
        # change the message bases on language
        data = response['data']['data']
        if type(data) is dict and 'message' in data.keys():
            response['data']['data']['message'] = get_message(lang=lang, message_code=data['message'])
    except KeyError:
        pass
    except MessageMappingException as e:
        LOGGER.exception(e)
    return json_response(response['data'], status=response['status'])
