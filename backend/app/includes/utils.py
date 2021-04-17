def user_info_response(user):
    res = {}
    keys = ['id', 'username', 'email', 'role', 'created_at', 'avatar_url', 'active']
    for key in keys:
        if key in user:
            res[key] = user[key]
    return res
