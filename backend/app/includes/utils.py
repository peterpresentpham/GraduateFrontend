from app.constants import role


student_key = ['id', 'username', 'email', 'gender', 'name', 'student_information', 'education_information',
               'personal_information', 'role', 'created_at', 'avatar_url', 'active']


def user_info_response(user, _role):
    res = {}
    keys = ''
    if _role == role.STUDENT:
        keys = student_key
    for key in keys:
        if key in user:
            res[key] = user[key]
    return res
