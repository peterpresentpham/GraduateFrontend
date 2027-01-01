import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { queries } from '../../api/queries';
import { Avatar } from '../../components/Avatar';
import { Details } from '../../components/Details';
import { Page, Section } from '../../components/Page';
import { PublicationDetails } from '../../components/PublicationDetails';
import { Loaded } from '../../components/Status';

const SUMMARY = 'cursor-pointer py-2 font-medium';

export default function Home() {
  const { t } = useTranslation();
  const profile = useQuery(queries.profile());
  const publications = useQuery(queries.publications());
  const classes = useQuery(queries.currentTeacherClasses());
  return (
    <Page title={t('homepage')}>
      <div className="grid items-start gap-5 md:grid-cols-[14rem_minmax(0,1fr)]">
        <Loaded query={profile}>
          {({ name, avatar_url, profile: { teacher_information: teacher } }) => (
            <div className="card space-y-2 border-t-4 border-t-red-700">
              <Avatar url={avatar_url} name={name} className="aspect-square w-full text-6xl" />
              <p className="text-xl font-bold">{name}</p>
              <p>{teacher?.degree}</p>
              <p>{teacher?.position}</p>
            </div>
          )}
        </Loaded>
        <div className="space-y-5">
          <Section title={t('summary')}>
            <p>{profile.data?.profile.teacher_information?.introduction}</p>
          </Section>
          <Section title={t('publication')}>
            <Loaded query={publications}>
              {(items) => (
                <div className="divide-y divide-primary-300">
                  {items.length === 0 && t('noData')}
                  {items.map((item) => (
                    <details key={item.id}>
                      <summary className={SUMMARY}>{item.title}</summary>
                      <div className="p-3">
                        <PublicationDetails item={item} />
                      </div>
                    </details>
                  ))}
                </div>
              )}
            </Loaded>
          </Section>
          <Section title={t('currentCourses')}>
            <Loaded query={classes}>
              {(items) => (
                <div className="divide-y divide-primary-300">
                  {items.length === 0 && t('noData')}
                  {items.map((item) => (
                    <details key={item.classMongoId}>
                      <summary className={SUMMARY}>{item.name}</summary>
                      <div className="p-3">
                        <Details
                          items={[
                            [t('courseId'), item.courseId],
                            [t('classId'), item.classId],
                            [t('program'), item.program],
                          ]}
                        />
                      </div>
                    </details>
                  ))}
                </div>
              )}
            </Loaded>
          </Section>
        </div>
      </div>
    </Page>
  );
}
