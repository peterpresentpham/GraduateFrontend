import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { queries } from '../../api/queries';
import { Avatar } from '../../components/Avatar';
import { Details } from '../../components/Details';
import { Page, Section } from '../../components/Page';
import { Loaded } from '../../components/Status';

export default function Home() {
  const { t } = useTranslation();
  const profile = useQuery(queries.profile());
  return (
    <Page title={t('aboutStudent')}>
      <Loaded query={profile}>
        {({ name, gender, email, avatar_url, profile: details }) => {
          const student = details.student_information;
          const education = details.education_information;
          return (
            <div className="grid items-start gap-5 md:grid-cols-[14rem_minmax(0,1fr)]">
              <div className="card space-y-3 border-t-4 border-t-red-700">
                <Avatar url={avatar_url} name={name} className="aspect-square w-full text-6xl" />
                <p className="text-xl font-bold">{name}</p>
                <p>{student?.class}</p>
              </div>
              <div className="space-y-5">
                <Section title={t('aboutStudent')}>
                  <Details
                    columns={2}
                    items={[
                      [t('name'), name],
                      [t('gender'), t(gender)],
                      [t('studentId'), student?.student_id],
                      [t('yearInUniversity'), student?.yearInUniversity],
                      [t('class'), student?.class],
                      [t('level'), student?.level],
                      [t('_course'), student?.course],
                      [t('program'), student?.program],
                      [t('school'), student?.school],
                      [t('status'), student && t(student.status)],
                      [
                        t('email'),
                        <a key="email" className="link" href={`mailto:${email}`}>
                          {email}
                        </a>,
                      ],
                    ]}
                  />
                </Section>
                <Section title={t('educationInfo')}>
                  <Details
                    columns={2}
                    items={[
                      [t('semester'), education?.semester],
                      [t('accumulation'), education?.accumulation],
                      ['CPA', education?.cpa],
                      [t('debt'), education?.debt],
                    ]}
                  />
                </Section>
                <Section title={t('personalInfo')}>
                  <Details items={[[t('address'), details.personal_information?.address]]} />
                </Section>
              </div>
            </div>
          );
        }}
      </Loaded>
    </Page>
  );
}
