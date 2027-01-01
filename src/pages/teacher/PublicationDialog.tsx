import { useMutation, useQuery } from '@tanstack/react-query';
import { type ComponentProps, useId, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';
import { api } from '../../api/client';
import { queries, queryClient } from '../../api/queries';
import type { Publication, PublicationInput } from '../../api/types';
import { Field, TextInput } from '../../components/Field';
import { Modal } from '../../components/Modal';

type Form = Omit<PublicationInput, 'authors' | 'numberOfPage' | 'benefit'> & {
  authorIds: string[];
  numberOfPage: string;
  benefit: string;
};

const initialForm = (item?: Publication): Form => ({
  title: item?.title ?? '',
  conference: item?.conference ?? '',
  issuedDate: item?.issuedDate ?? '',
  typePublish: item?.typePublish.id ?? '',
  otherAuthors: String(item?.otherAuthors ?? ''),
  url: item?.url ?? '',
  numberOfPage: String(item?.numberOfPage ?? ''),
  benefit: String(item?.benefit ?? 0),
  main_author: item?.main_author ?? false,
  first_author: item?.first_author ?? false,
  corresponding_author: item?.corresponding_author ?? false,
  authorIds: item?.authors.map((author) => author.id) ?? [],
});

/** Create a publication, or propose a change to one. Co-authors and an administrator confirm it. */
export function PublicationDialog({ item, onClose }: { item?: Publication; onClose: () => void }) {
  const { t } = useTranslation();
  const formId = useId();
  const [form, setForm] = useState(() => initialForm(item));
  const profile = useQuery(queries.profile());
  const teachers = useQuery(queries.teachers());
  const types = useQuery(queries.publicationTypes());
  const me = profile.data?.id;

  const save = useMutation({
    mutationFn: () => {
      const { authorIds, ...fields } = form;
      const body: PublicationInput = {
        ...fields,
        // Whoever submits a publication is always one of its authors.
        authors: [...new Set([me!, ...authorIds])].map((id) => ({ id })),
        numberOfPage: Number(form.numberOfPage),
        benefit: Number(form.benefit),
      };
      return item ? api.put(`publication/${item.id}`, body) : api.post('publication', body);
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries(queries.publications());
      toast.success(t(item ? 'editSuccess' : 'addSuccess'));
      onClose();
    },
    onError: (error) => toast.error(error.message),
  });

  const text = (
    name:
      'title' | 'conference' | 'url' | 'otherAuthors' | 'issuedDate' | 'numberOfPage' | 'benefit',
    props: ComponentProps<'input'> = {}
  ) => (
    <TextInput
      {...props}
      value={form[name]}
      onChange={(event) => setForm({ ...form, [name]: event.target.value })}
    />
  );
  const checkbox = (
    name: 'main_author' | 'first_author' | 'corresponding_author',
    label: string
  ) => (
    <label className="flex items-center gap-2">
      <input
        type="checkbox"
        checked={form[name]}
        onChange={(event) => setForm({ ...form, [name]: event.target.checked })}
      />
      {label}
    </label>
  );
  const toggleAuthor = (id: string) =>
    setForm({
      ...form,
      authorIds: form.authorIds.includes(id)
        ? form.authorIds.filter((author) => author !== id)
        : [...form.authorIds, id],
    });

  return (
    <Modal
      title={t(item ? 'editPublicationTitle' : 'addPublication')}
      onClose={onClose}
      actions={
        <button form={formId} className="btn btn-primary" disabled={save.isPending || !me}>
          {t(save.isPending ? 'loading' : 'save')}
        </button>
      }
    >
      <form
        id={formId}
        className="grid gap-4 sm:grid-cols-2"
        onSubmit={(event) => {
          event.preventDefault();
          if (!save.isPending) save.mutate();
        }}
      >
        <Field label={t('title')} className="sm:col-span-2">
          {text('title', { required: true, maxLength: 1000 })}
        </Field>
        <Field label={t('conference')} className="sm:col-span-2">
          {text('conference', { required: true, maxLength: 1000 })}
        </Field>
        <Field label="Link" className="sm:col-span-2">
          {text('url', { type: 'url', placeholder: 'https://', pattern: 'https?://.+' })}
        </Field>
        <Field label={t('issuedDate')}>
          {text('issuedDate', { type: 'date', required: true })}
        </Field>
        <div>
          <label htmlFor={`${formId}-type`} className="mb-1 block text-sm font-medium">
            {t('typePublish')}
          </label>
          <select
            id={`${formId}-type`}
            required
            className="field"
            value={form.typePublish}
            onChange={(event) => setForm({ ...form, typePublish: event.target.value })}
          >
            <option value="">—</option>
            {types.data?.map(({ id, title }) => (
              <option key={id} value={id}>
                {title}
              </option>
            ))}
          </select>
        </div>
        <fieldset className="sm:col-span-2">
          <legend className="mb-1 text-sm font-medium">{t('coAuthors')}</legend>
          <div className="grid max-h-44 gap-2 overflow-y-auto rounded-md border border-primary-400 p-3 sm:grid-cols-2">
            {teachers.data
              ?.filter(({ id }) => id !== me)
              .map(({ id, name }) => (
                <label key={id} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.authorIds.includes(id)}
                    onChange={() => toggleAuthor(id)}
                  />
                  {name}
                </label>
              ))}
          </div>
        </fieldset>
        <Field label={t('otherAuthorHint')} className="sm:col-span-2">
          {text('otherAuthors', { maxLength: 2000 })}
        </Field>
        <fieldset className="flex flex-wrap gap-x-6 gap-y-2 sm:col-span-2">
          <legend className="mb-1 text-sm font-medium">{t('yourRole')}</legend>
          {checkbox('main_author', t('mainAuthor'))}
          {checkbox('first_author', t('firstAuthor'))}
          {checkbox('corresponding_author', t('correspondingAuthor'))}
        </fieldset>
        <Field label={t('numberOfPage')}>
          {text('numberOfPage', { type: 'number', min: 1, step: 1, required: true })}
        </Field>
        <Field label={t('benefit')}>
          {text('benefit', { type: 'number', min: 0, step: 'any', required: true })}
        </Field>
      </form>
    </Modal>
  );
}
