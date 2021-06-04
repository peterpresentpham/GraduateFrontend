export const UserEvent = {
    INIT_USER: 'init_user',
    ON_INPUT: 'on_input',
    RE_AUTH: 're_auth',
    INIT_ROLE: 'init_role',
    LOGOUT: 'logout'
}

export const SwitchEvent = {
    INIT_PAGE: 'init_page',
    CHANGE_PAGE: 'change_page'
}

export const ClassEvent = {
    INIT_CLASS: 'init_class'
}

export const PublicationEvent = {
    INIT_PUBLICATION: 'init_publication',
    ON_CREATE_PUBLICATION: 'on_create_publication',
    ON_EDIT_PUBLICATION: 'on_edit_publication',
    ON_DELETE_PUBLICATION: 'on_delete_publication',

    INIT_ADMIN_PUBLICATION: 'init_admin_publication'
}

export const QuestionEvent = {
    INIT_QUESTION: 'init_question',
    ADD_QUESTION: 'add_question',
    ADD_ANSWER: 'add_answer',
    CHANGE_QUESTION_TITLE: 'change_question_title',
    CHANGE_ANSWER_TITLE: 'change_answer_title',
    CHANGE_ANSWER_SCORE: 'change_answer_score',
    ON_MOVE_QUESTION_UP: 'on_move_question_up',
    ON_MOVE_QUESTION_DOWN: 'on_move_question_down',
    ON_MOVE_ANSWER_UP: 'on_move_answer_up',
    ON_MOVE_ANSWER_DOWN: 'on_move_answer_down',
    DELETE_QUESTION: 'delete_question',
    DELETE_ANSWER: 'delete_answer'
}
