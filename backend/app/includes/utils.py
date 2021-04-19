from app.constants import role
from app import model

student_key = ['id', 'username', 'email', 'gender', 'name', 'student_information', 'education_information',
               'personal_information', 'role', 'created_at', 'avatar_url', 'active']
teacher_key = ['id', 'username', 'email', 'gender', 'name', 'active', 'role', 'avatar_url', 'last_login', 'create_at',
               'teacher_information', 'publication', 'research', 'project', 'courses']


def student_info_response(user, key_list=None):
    res = {}
    keys = ''
    if key_list is not None:
        keys = key_list
    else:
        keys = student_key
    for key in keys:
        if key in user:
            res[key] = user[key]
    return res


def teacher_info_response(user, key_list=None):
    res = {}
    keys = ''
    if key_list is not None:
        keys = key_list
    else:
        keys = teacher_key
    for key in keys:
        if key in user:
            if key == 'publication':
                publications = []
                for publication in user['publication']:
                    _publication = model.get_publication_by_id(publication['id'])
                    if _publication is not None:
                        _publication['isMainAuthor'] = publication['isMainAuthor']
                        publications.append(_publication)
                res[key] = publications
            else:
                res[key] = user[key]
    return res


def user_info_response(user, key_list=None):
    if user['role'] == role.STUDENT:
        return student_info_response(user, key_list)
    elif user['role'] == role.TEACHER:
        return teacher_info_response(user, key_list)
    else:
        return user
