from app.constants import message

user_login_schema = {
    "type": "object",
    "properties": {
        "username": {"type": "string"},
        "password": {
            "type": "string",
            "pattern": "^(?=.*\d)(?=.*[a-z])(?=.*[a-zA-Z]).{8,}$"
        }
    },
    "required": ["username", "password"]
}

user_register_schema = {
    "type": "object",
    "properties": {
        "username": {
            "type": "string",
            "pattern": "^[^\s=\\~`!@#$%^&*()-+{};:'<>,./?|[\]]*$",
            "messages": {
                "pattern": message.INVALID_USERNAME_PATTERN
            }
        },
        "email": {
            "type": "string",
            "pattern": "^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+["
                       "^<>()[\]\.,;:\s@\"]{2,})$",
            "messages": {
                "pattern": message.INVALID_EMAIL_PATTERN
            }
        },
        "password": {
            "type": "string",
            "pattern": "^(?=.*\d)(?=.*[a-z])(?=.*[a-zA-Z]).{8,}$",
            "messages": {
                "pattern": message.INVALID_PASSWORD_PATTERN
            }
        }
    },
    "required": ["username", "email", "password"]
}

add_admin_schema = {
    "type": "object",
    "properties": {
        "username": {
            "type": "string",
            "pattern": "^[^\s=\\~`!@#$%^&*()-+{};:'<>,./?|[\]]*$",
            "messages": {
                "pattern": message.INVALID_USERNAME_PATTERN
            }
        },
        "email": {
            "type": "string",
            "pattern": "^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$",
            "messages": {
                "pattern": message.INVALID_EMAIL_PATTERN
            }
        }
    }
}
