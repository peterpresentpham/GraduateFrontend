from app.exceptions import MessageMappingException

BAD_REQUEST = "bad_request"

INVALID_TOKEN = "invalid_token"
TOKEN_EXPIRED = "token_expired"
INVALID_CREDENTIAL = "invalid_credentials"
USERNAME_EXISTS = "username_exists"
EMAIL_EXISTS = "email_exists"
INVALID_EMAIL_PATTERN = "invalid_email_pattern"
INVALID_USERNAME_PATTERN = "invalid_username_pattern"
INVALID_PASSWORD_PATTERN = "invalid_password_pattern"
INVALID_URL_PATTERN = "invalid_url_pattern"
UNAUTHORIZED = "unauthorized"
PAGE_NOT_FOUND = "page_not_found"
PERMISSION_DENIES = "permission_denies"
DO_NOT_DELETE_USER = "do_not_delete_user"
EXISTING_PUBLICATION = "existing_publication"
NOT_FOUND_PUBLICATION = "not_found_publication"

list_langs = ["en", "vi"]
DEFAULT_LANG = "en"

lang_enUS = {
    BAD_REQUEST: "Your request was invalid or server got an error",
    INVALID_TOKEN: "Token invalid",
    TOKEN_EXPIRED: "Login session has expired. Please login again",
    USERNAME_EXISTS: "Username was used",
    EMAIL_EXISTS: "Email was used",
    INVALID_CREDENTIAL: "Username or password are incorrect",
    INVALID_EMAIL_PATTERN: "Email address is in the wrong format",
    INVALID_USERNAME_PATTERN: "Username must contain at least 6 characters, include letters, numbers and underscores",
    INVALID_PASSWORD_PATTERN: "Password must contain at least 8 characters, include at least one letter and number",
    INVALID_URL_PATTERN: "Url wrong pattern",
    PERMISSION_DENIES: "The client is not permitted access to the resource",
    DO_NOT_DELETE_USER: "Something wrong, do not delete user",
    EXISTING_PUBLICATION: "publication existed",
    NOT_FOUND_PUBLICATION: "publication not found"
}

lang_vi = {
    BAD_REQUEST: "Yêu cầu không hợp lệ",
    INVALID_TOKEN: "Token không hợp lệ",
    TOKEN_EXPIRED: "Phiên đăng nhập đã hết hạn. Hãy đăng nhập lại",
    USERNAME_EXISTS: "Tên tài khoản đã được sử dụng",
    EMAIL_EXISTS: "Email đã được sử dụng",
    INVALID_CREDENTIAL: "Tài khoản không chính xác",
    INVALID_EMAIL_PATTERN: "Email không đúng định dạng",
    INVALID_USERNAME_PATTERN: "Tên tài khoản phải chứa ít nhất 6 ký tự, bao gồm các ký tự chữ cái, chữ số và dấu gạch dưới",
    INVALID_PASSWORD_PATTERN: "Mật khẩu phải chứa ít nhất 8 ký tự, bao gồm ít nhất một ký tự chữ cái và chữ số",
    INVALID_URL_PATTERN: "Nhập lại một đường l",
    PERMISSION_DENIES: "Không được phép truy cập vào tài nguyên",
    DO_NOT_DELETE_USER: "có lỗi xảy ra, không thể xóa được tài khoản",
    EXISTING_PUBLICATION: "công bố khoa học đã tồn tại",
    NOT_FOUND_PUBLICATION: "Công bố khoa học không tồn tại"
}

messages_mapping = {
    "en": lang_enUS,
    "vi": lang_vi,
}

messages_mapping.keys()


def get_message(lang, message_code):
    if lang not in list_langs:
        # raise MessageMappingExceptio
        lang = DEFAULT_LANG
    if message_code not in messages_mapping[lang].keys():
        raise MessageMappingException(
            "The message with code '%s' does not exists in language '%s'" % (message_code, lang)
        )
    return messages_mapping[lang][message_code]
