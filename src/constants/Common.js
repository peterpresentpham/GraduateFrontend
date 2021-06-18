export const APP_NAME = "HUST Evaluate";
export const LANGUAGE = "lang";
export const JWT = 'jwt';
export const PAGE = 'page';
export const ROLE = 'role';

export const USER = 'user';
export const STUDENT = 'student';
export const TEACHER = 'teacher';
export const ADMIN = 'admin';

export const SUCCESS = "success";
export const FAILED = 'failed';

export const HOME = 'home';
export const ANNOUNCEMENT = 'announcement';
export const ACCOUNT = 'account';
export const EVALUATE = 'evaluate';
export const PUBLICATION = 'publication';
export const COURSES = 'courses';
export const SETTING = 'setting';
export const TEACHER_LIST = 'teacher_list';
export const STUDENT_LIST = 'student_list';
export const PUBLICATION_LIST = 'publication_list';
export const ADMIN_PUBLICATION = 'admin_publication';

export const THEME = 'theme';
export const LIGHT_THEME = 'light';
export const DARK_THEME = 'dark';
export const AMOLED_THEME = 'amoled';

export const RESEARCH = 'research';
export const SERVE = 'serve';
export const CONSCIENTIOUS = 'conscientious';
export const COMLIANCE = 'comliance';
export const COOPERATE = 'cooperate';
export const COURSE = 'course';

export const NEW_PUBLICATION = 'new_publication';
export const EXIST_PUBLICATION = 'exist_publication';
export const EDIT_PUBLICATION = 'edit_publication';
export const OK_PUBLICATION = 'ok_publication';
export const LOADING_PUBLICATION = 'loading_publication';
export const INACCURACY_PUBLICATION = 'inaccuracy_publication';
export const PENDING_PUBLICATION = 'pending_publication';

export const NEW_NOTIFICATION = 'new_notification'
export const PENDING_NOTIFICATION = 'pending_notification'
export const FAIL_NOTIFICATION = 'fail_notification'
export const SUCCESS_NOTIFICATION = 'success_notification'
export const COMPLETE_NOTIFICATION = 'complete_notification'

export const NEW_QUESTION = 'new_question'
export const NEW_ANSWER = 'new_answer'
export const UPDATE_QUESION = 'update_question'
export const UPDATE_ANSWER = 'update_answer'
export const DELETE_QUESTION = 'delete_question'
export const DELETE_ANSWER = 'delete_answer'

export const isProduction = process.env.NODE_ENV === 'production';

let BASE_URL_PARAM;
if(isProduction){
    BASE_URL_PARAM = {
        BACKEND_ROOT_URL: "https://graduate-backend.herokuapp.com/",
        FRONTEND_ROOT_URL: "https://graduate-4dd37.web.app"
    }
}
else{
    BASE_URL_PARAM = {
        BACKEND_ROOT_URL: "http://localhost:8080/v1",
        FRONTEND_ROOT_URL: "http://localhost:8000"
    }
}

export const BASE_URL = BASE_URL_PARAM;
