from app.constants import message

# user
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

# publication
add_publication = {
    "type": "object",
    "properties": {
        "title": {"type": "string"},
        "mainAuthor": {"type": "string"},
        "authors": {"type": "string"},
        "conference": {"type": "string"},
        "issuedDate": {
            "type": "string"
        },
        "url": {
            "type": "string"
        },
        "numberOfPage": {"type": "number"},
        "typePublish": {"type": "string"},
        "certification": {"type": "object"},
        "book": {"type": "object"},
        "benefit": {"type": "number"}
    },
    "required": ["title", "mainAuthor", "authors", "conference", "issuedDate", "numberOfPage", "typePublish"]
}

add_list_publications = {
    "type": "object",
    "properties": {
        "publications": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "title": {"type": "string"},
                    "mainAuthor": {"type": "string"},
                    "authors": {"type": "string"},
                    "conference": {"type": "string"},
                    "issuedDate": {
                        "type": "string"
                    },
                    "url": {
                        "type": "string"
                    },
                    "numberOfPage": {"type": "number"},
                    "typePublish": {"type": "string"},
                    "certification": {"type": "object"},
                    "book": {"type": "object"},
                    "benefit": {"type": "number"}
                },
                "required": ["title", "mainAuthor", "authors", "conference", "issuedDate", "numberOfPage",
                             "typePublish"]
            }
        }
    },
    "required": ["publications"]
}

# courses
add_courses = {
    "type": "object",
    "properties": {
        "name": {"type": "string"},
        "courseId": {"type": "string"},
        "program": {"type": "string"}
    },
    "required": ["name", "courseId", "program"]
}
