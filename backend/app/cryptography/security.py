import base64
import hashlib
import os
from datetime import datetime, timedelta

import jwt

AUTHORIZATION = 'Authorization'
AUTH_PREFIX = 'Bearer'
JWT_KEY = os.environ.get('SECRET_KEY', 'kksjkjakdjdjkad')
EXPIRED_TIME = 365


def encode_jwt(payload):
    payload['exp'] = datetime.utcnow() + timedelta(days=EXPIRED_TIME)
    token = jwt.encode(payload, key=JWT_KEY, algorithm='HS256', )
    token = token.decode('utf-8')
    return token


def sha(data):
    if isinstance(data, str):
        data = data.encode('utf-8')
    m = hashlib.sha1()
    m.update(data)
    return m.hexdigest()


def encode_base64(data):
    return base64.b64encode(data).decode('utf8')
