import os
import pathlib
import yaml

from dotenv import load_dotenv


PATH = pathlib.Path(__file__).parent

settings_file = os.environ.get('SETTINGS_FILE', 'api.dev.yml')
DEFAULT_CONFIG_PATH = PATH / 'config' / settings_file
with open(DEFAULT_CONFIG_PATH, 'r') as ymlfile:
    cfg = yaml.load(ymlfile, Loader=yaml.FullLoader)
load_dotenv(dotenv_path=pathlib.Path(PATH / '.env'))

APP_HOST = cfg['app']['host']
APP_PORT = cfg['app']['port']

MONGO_HOST = cfg['mongo']['host']
MONGO_PORT = cfg['mongo']['port']
CLIENT = os.environ.get('CLIENT', 'myproject')
USERNAME = os.environ.get('MONGO_USERNAME', 'myproject')
PASSWORD = os.environ.get('MONGO_PASSWORD', 'myproject')
USERS_COLLECTION = os.environ.get('USERS_COLLECTION', 'users')
PUBLICATION_COLLECTION = os.environ.get('PUBLICATION_COLLECTION', 'publications')
RESEARCH_COLLECTION = os.environ.get('RESEARCH_COLLECTION', 'research')
COURSES_COLLECTION = os.environ.get('COURSES_COLLECTION', 'courses')


# GOOGLE_API_CLIENT_ID = os.environ.get('GOOGLE_API_CLIENT_ID')
# GOOGLE_API_CLIENT_SECRET = os.environ.get('GOOGLE_API_CLIENT_SECRET')
