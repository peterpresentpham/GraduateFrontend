from app.constants import role


student_key = ['id', 'username', 'email', 'gender', 'name', 'student_information', 'education_information',
               'personal_information', 'role', 'created_at', 'avatar_url', 'active']
teacher_key = ['id', 'username', 'email', 'gender', 'name', 'active', 'role', 'avatar_url', 'last_login', 'create_at',
               'teacher_information', 'publication', 'research', 'project', 'courses']


def user_info_response(user, _role, key_list = None):
    res = {}
    keys = ''
    if key_list is not None:
        keys = key_list
    else:
        if _role == role.STUDENT:
            keys = student_key
        elif _role == role.TEACHER:
            keys = teacher_key
    for key in keys:
        if key in user:
            res[key] = user[key]
    return res
