import logging
from bson.json_util import ObjectId
from bson.errors import InvalidId
from pymongo import MongoClient, TEXT

from settings import (MONGO_HOST, MONGO_PORT, USERNAME, PASSWORD, CLIENT, USERS_COLLECTION, PUBLICATION_COLLECTION,
                      RESEARCH_COLLECTION, COURSES_COLLECTION)

LOGGER = logging.getLogger(__name__)

client = MongoClient(MONGO_HOST, MONGO_PORT, username=USERNAME, password=PASSWORD)
database = client[CLIENT]
users_collection = database[USERS_COLLECTION]
publication_collection = database[PUBLICATION_COLLECTION]
research_collection = database[RESEARCH_COLLECTION]
courses_collection = database[COURSES_COLLECTION]


def convert_mongo_id(mongo_doc):
    """
    Convert ObjectId to string, change key '_id' to 'id'
    """
    if mongo_doc is not None:
        mongo_doc.update({'id': str(mongo_doc.pop('_id'))})
    return mongo_doc


# ------------ users ------------
def create_user(data):
    try:
        _id = users_collection.insert_one(data).inserted_id
        user = users_collection.find_one({'_id': ObjectId(_id)})
        return convert_mongo_id(user)
    except InvalidId:
        pass
    except Exception as e:
        LOGGER.exception(e)
    return None


def update_user(data, user_id):
    try:
        # data = {'$set': data}
        users_collection.find_one_and_update(
            {'_id': ObjectId(user_id)},
            {'$set': data}
        )
        new_user = users_collection.find_one({'_id': ObjectId(user_id)})
        return convert_mongo_id(new_user)
    except InvalidId:
        pass
    except Exception as e:
        LOGGER.exception(e)
    return None


def update_user_last_login(user_id, login_time):
    try:
        users_collection.find_one_and_update(
            {'_id': ObjectId(user_id)},
            {'$set': {'last_login': login_time}}
        )
    except InvalidId:
        pass
    except Exception as e:
        LOGGER.exception(e)


def update_user_password(user_id, password):
    try:
        user = users_collection.find_one({'_id': ObjectId(user_id)})
        user['password'] = password
        users_collection.save(user)
        return True
    except InvalidId:
        pass
    except Exception as e:
        LOGGER.exception(e)
    return False


def delete_user(user_id):
    try:
        user = users_collection.find_one({'_id': user_id})
        user['active'] = False
        users_collection.save(user)
        return True
    except Exception as e:
        LOGGER.exception(e)
    return False


def delete_user_fields(user_id, fields):
    try:
        users_collection.update(
            {'_id': ObjectId(user_id)},
            {'$unset': {key: "" for key in fields}}
        )
        user = users_collection.find_one({'_id': ObjectId(user_id)})
        return convert_mongo_id(user)
    except InvalidId:
        pass
    except Exception as e:
        LOGGER.exception(e)
    return None


def get_user_by_username(username, active=True):
    try:
        if active == 'all':
            user = users_collection.find_one({'username': username})
        else:
            user = users_collection.find_one({'username': username, 'active': active})
        return convert_mongo_id(user)
    except Exception as e:
        LOGGER.exception(e)
    return None


def get_user_by_email(email, active=True):
    try:
        if active == 'all':
            user = users_collection.find_one({'email': email})
        else:
            user = users_collection.find_one({'email': email, 'active': active})
        return convert_mongo_id(user)
    except Exception as e:
        LOGGER.exception(e)
    return None


def get_user_by_id(user_id, active=True):
    try:
        if active == 'all':
            user = users_collection.find_one({'_id': ObjectId(user_id)})
        else:
            user = users_collection.find_one({'_id': ObjectId(user_id), 'active': active})
        return convert_mongo_id(user)
    except InvalidId:
        pass
    except Exception as e:
        LOGGER.exception(e)
    return None


def get_users():
    try:
        return users_collection.find()
    except Exception as e:
        LOGGER.exception(e)
        return None


# -------------publication----------------
def create_publication(data, user_id):
    try:
        user = users_collection.find_one({'_id': ObjectId(user_id)})
        _id = publication_collection.insert_one(data).inserted_id
        publication_list = user.publication
        publication_list.append({
            'id': _id,
            'isMainAuthor': true
        })
        user = users_collection.find_one_and_update({'_id': ObjectId(user_id)}, {'$inc': {'publication': publication_list}})
        # publication = publication_collection.find_one({'_id': ObjectId(_id)})
        return convert_mongo_id(user)
    except InvalidId:
        pass
    except Exception as e:
        LOGGER.exception(e)
    return None


def add_exist_publication(publication_id, user_id):
    try:
        user = users_collection.find_one({'_id': ObjectId(user_id)})
        publication_list = user.publication
        publication_list.append({
            'id': publication_id,
            'isMainAuthor': true
        })
        user = users_collection.find_one_and_update({'_id': ObjectId(user_id)}, {'$inc': {'publication': publication_list}})
        return convert_mongo_id(user)
    except InvalidId:
        pass
    except Exception as e:
        LOGGER.exception(e)
    return None


def bulk_create_publication(publications):
    try:
        insert_ids = publication_collection.insert_many(publications).inserted_ids
        return [str(id_) for id_ in insert_ids]
    except Exception as e:
        LOGGER.exception(e)
    return None


def get_publications_by_list_names(publication_names):
    try:
        return list(publication_collection.find({'title': {'$in': publication_names}}))
    except Exception as e:
        LOGGER.exception(e)
    return None


def get_publication_by_id(publication_id):
    try:
        publication = publication_collection.find_one({'_id': ObjectId(publication_id)})
        return convert_mongo_id(publication)
    except InvalidId:
        pass
    except Exception as e:
        LOGGER.exception(e)
    return None


def get_publication_by_filter(filter):
    try:
        publication = publication_collection.find_one(filter)
        return convert_mongo_id(publication)
    except InvalidId:
        pass
    except Exception as e:
        LOGGER.exception(e)
    return None
