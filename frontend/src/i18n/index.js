import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import resources from './locales';

const languages = [
	{
		code: 'vi',
		name: 'Vietnamese(Việt Nam)'
	},
	{
		code: 'en',
		name: 'English (US)',
	}
];

i18n.use(initReactI18next).init({
	resources,
	lng: 'vi',
	fallbackLng: 'vi',
});

export { languages };

export default i18n;
