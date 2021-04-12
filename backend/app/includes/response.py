from aiohttp.web import json_response


def success(response_data=None, status=200, **kwargs):
    response = {
        "status": "success",
        **kwargs
    }
    if response_data is not None:
        if "data" in response.keys():
            response["data"].update(response_data)
        else:
            response.update({"data": response_data})

    return {
        "data": response,
        "status": status
    }


def fail(message=None, status=200, **kwargs):
    response = {
        "status": "failed",
        **kwargs
    }
    if message is not None:
        if "data" in response.keys():
            response["data"].update({"message": message})
        else:
            response.update({"data": {"message": message}})

    return {
        "data": response,
        "status": status
    }
