from jsonschema import validate, ValidationError


def validate_schema(body, schema):
    try:
        validate(instance=body, schema=schema)
    except ValidationError as e:
        try:
            constrain = e.schema_path[2]
            e.message = e.schema['messages'][constrain]
        except Exception:
            pass
        raise e


def filter_schema(body, schema):
    type_ = schema['type']
    if type_ == 'object':
        if 'properties' not in schema:
            return body.copy()

        result = {}
        valid_fields = schema['properties'].keys()
        for key in valid_fields:
            if key in body:
                result[key] = filter_schema(body.get(key), schema['properties'][key])
        return result

    elif type_ == 'array':
        if 'items' not in schema:
            return body.copy()

        result = []
        for item in body:
            result.append(filter_schema(item, schema['items']))
        return result
    else:
        return body
