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
UNAUTHORIZED = "unauthorized"
EXISTING_TEMPLATE = "existing_template"
TEMPLATE_NOT_FOUND = "template_not_found"
CV_NOT_FOUND = "cv_not_found"
PAGE_NOT_FOUND = "page_not_found"
PERMISSION_DENIES = "permission_denies"
INVALID_DATA_ID = "invalid_data_id"
DATA_ID_REQUIRE = "data_id_require"
EXISTING_SOURCE = "existing_source"
SOURCE_NOT_FOUND = "source_not_found"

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
    EXISTING_TEMPLATE: "Template name was used",
    TEMPLATE_NOT_FOUND: "Not found template",
    PERMISSION_DENIES: "The client is not permitted access to the resource",
    INVALID_DATA_ID: "Data ID is incorrect",
    DATA_ID_REQUIRE: "Data ID is required",
    EXISTING_SOURCE: "Data source already exist",
    SOURCE_NOT_FOUND: "Data source not found"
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
    EXISTING_TEMPLATE: "Tên mẫu CV đã được sử dụng",
    TEMPLATE_NOT_FOUND: "Không tìm được mẫu CV",
    PERMISSION_DENIES: "Không được phép truy cập vào tài nguyên",
    INVALID_DATA_ID: "Data ID không chính xác",
    DATA_ID_REQUIRE: "Data ID được yêu cầu",
    EXISTING_SOURCE: "Nguồn dữ liệu đã tồn tại",
    SOURCE_NOT_FOUND: "Không tìm được nguồn dữ liệu"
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
