import { type Page, expect, test as base } from '@playwright/test';

// Any error in the browser console fails the test, unless the test expects it.
const test = base.extend<{ expectedErrors: RegExp[] }>({
  expectedErrors: [[], { option: true }],
  page: async ({ page, expectedErrors }, use) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error' || message.type() === 'warning') errors.push(message.text());
    });
    await use(page);
    expect(errors.filter((text) => !expectedErrors.some((known) => known.test(text)))).toEqual([]);
  },
});

const PASSWORD = 'Demo12345';

async function logIn(page: Page, username: string) {
  await page.goto('/login');
  await page.getByLabel('Tên đăng nhập hoặc email').fill(username);
  await page.getByLabel('Mật khẩu', { exact: true }).fill(PASSWORD);
  await page.getByRole('button', { name: 'Đăng nhập', exact: true }).click();
  await expect(page.getByRole('navigation')).toBeVisible();
}

const open = (page: Page, name: string) =>
  page.getByRole('navigation').getByRole('link', { name, exact: true }).click();

test.describe('with failing requests', () => {
  test.use({ expectedErrors: [/status of (401|404)/] });

  test('a wrong password is explained', async ({ page }) => {
    await page.goto('/login');
    await page.getByLabel('Tên đăng nhập hoặc email').fill('student1');
    await page.getByLabel('Mật khẩu', { exact: true }).fill('wrong');
    await page.getByRole('button', { name: 'Đăng nhập', exact: true }).click();
    await expect(page.getByRole('alert')).toHaveText('Tài khoản hoặc mật khẩu không chính xác');
  });

  test('a student rates a class and can change the rating', async ({ page }) => {
    await logIn(page, 'student2');
    await expect(page.getByText('20180002')).toBeVisible();
    await open(page, 'Học phần');
    await expect(page.getByRole('heading', { name: 'Học phần' })).toBeVisible();
    const table = page.getByRole('table', { name: 'Học phần' });
    await table.getByRole('row').nth(1).click();
    await page.getByRole('button', { name: 'Đánh giá' }).click();

    const dialog = page.getByRole('dialog');
    const questions = dialog.getByRole('group');
    await expect(questions).toHaveCount(6);
    for (const question of await questions.all()) await question.getByRole('radio').nth(3).check();
    const comment = `Nhận xét ${Date.now()}`;
    await dialog.getByLabel('Phản hồi của bạn').fill(comment);
    await dialog.getByRole('button', { name: /Gửi|Chỉnh sửa/ }).click();
    await expect(dialog).toBeHidden();

    await page.getByRole('button', { name: 'Đánh giá' }).click();
    await expect(dialog.getByLabel('Phản hồi của bạn')).toHaveValue(comment);
    await expect(questions.first().getByRole('radio').nth(3)).toBeChecked();
    await expect(dialog.getByRole('button', { name: 'Chỉnh sửa' })).toBeVisible();
  });
});

test('pages are only open to their own role', async ({ page }) => {
  await page.goto('/teacher/courses');
  await expect(page).toHaveURL('/login');
  await logIn(page, 'student1');
  await page.goto('/admin/dashboard');
  await expect(page).toHaveURL('/student/home');
  await page.getByRole('button', { name: 'Đăng xuất' }).click();
  await expect(page).toHaveURL('/login');
  await page.goto('/student/home');
  await expect(page).toHaveURL('/login');
});

test('a teacher updates a score and exports the list', async ({ page }) => {
  await logIn(page, 'teacher1');
  await expect(page.getByText('Nguyễn Văn An').first()).toBeVisible();
  await open(page, 'Học phần');
  await page.getByRole('button', { name: 'Danh sách sinh viên' }).first().click();
  const dialog = page.getByRole('dialog');
  const score = dialog.getByLabel(/^Điểm kết thúc/).first();
  await score.fill('11');
  await expect(dialog.getByRole('alert')).toBeVisible();
  await expect(dialog.getByRole('button', { name: /^Lưu/ })).toBeDisabled();
  const value = (await score.getAttribute('value')) === '8.5' ? '7.5' : '8.5';
  await score.fill(value.replace('.', ','));
  const save = dialog.getByRole('button', { name: /^Lưu/ });
  // The same value as before leaves nothing to save.
  if (await save.isVisible()) {
    await save.click();
    await expect(page.getByText('Cập nhật điểm thành công')).toBeVisible();
  }
  await expect(score).toHaveValue(value);

  const download = page.waitForEvent('download');
  await dialog.getByRole('button', { name: 'Excel', exact: true }).click();
  const file = await download;
  expect(file.suggestedFilename()).toMatch(/^students-.*\.xlsx$/);

  // The exported file can be imported again and changes nothing.
  await dialog.locator('input[type=file]').setInputFiles(
    await file.path().then(async (path) => {
      const { readFile } = await import('node:fs/promises');
      return {
        name: 'scores.xlsx',
        mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        buffer: await readFile(path),
      };
    })
  );
  await expect(page.getByText('Điểm của 0 sinh viên thay đổi, 0 dòng không khớp')).toBeVisible();
});

test('a publication goes from its author to an administrator', async ({ page }) => {
  const title = `Bài báo thử ${Date.now()}`;
  await logIn(page, 'teacher3');
  await open(page, 'Công bố khoa học');
  await page.getByRole('button', { name: 'Thêm công bố khoa học' }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByLabel('Tiêu đề').fill(title);
  await dialog.getByLabel('Hội nghị').fill('Hội nghị thử');
  await dialog.getByLabel('Ngày ban hành').fill('2021-03-01');
  await dialog.getByLabel('Loại xuất bản').selectOption({ index: 1 });
  await dialog.getByLabel('Phạm Quốc Dũng').check();
  await dialog.getByLabel('Số trang').fill('8');
  await dialog.getByRole('button', { name: 'Lưu' }).click();
  await expect(dialog).toBeHidden();
  await expect(page.getByRole('row', { name: title })).toContainText('Mới');
  await page.getByRole('button', { name: 'Đăng xuất' }).click();

  for (const username of ['teacher4', 'admin']) {
    await logIn(page, username);
    await open(page, 'Thông báo');
    await expect(page.getByRole('article')).toContainText(title);
    await page.getByRole('button', { name: 'Xác nhận', exact: true }).click();
    await expect(page.getByText('Thành công')).toBeVisible();
    await page.getByRole('button', { name: 'Đăng xuất' }).click();
  }

  await logIn(page, 'teacher4');
  await open(page, 'Công bố khoa học');
  await expect(page.getByRole('row', { name: title })).toContainText('Đã xác thực');
});

test('an administrator edits a questionnaire', async ({ page }) => {
  await logIn(page, 'admin');
  await open(page, 'Học phần');
  await page.getByRole('button', { name: 'Chỉnh sửa: Mạng máy tính' }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByRole('group').first()).toBeVisible();
  const count = await dialog.getByRole('group').count();
  await dialog.getByRole('button', { name: 'Thêm câu hỏi' }).click();
  await dialog.getByLabel(`Câu hỏi ${count + 1}`, { exact: true }).fill('Câu hỏi thử');
  await dialog.getByLabel(`Câu hỏi ${count + 1}, Câu trả lời 1`, { exact: true }).fill('Có');
  await dialog.getByLabel(`Câu hỏi ${count + 1}, Câu trả lời 1, Điểm`).fill('5');
  await dialog.getByRole('button', { name: 'Lưu' }).click();
  await expect(dialog).toBeHidden();
  await page.getByRole('button', { name: 'Chỉnh sửa: Mạng máy tính' }).click();
  await expect(dialog.getByLabel(`Câu hỏi ${count + 1}`, { exact: true })).toHaveValue(
    'Câu hỏi thử'
  );
  await dialog.getByRole('button', { name: `Xóa: Câu hỏi ${count + 1}`, exact: true }).click();
  await dialog.getByRole('button', { name: 'Lưu' }).click();
  await expect(dialog).toBeHidden();
});

test('every page opens in both languages', async ({ page }) => {
  for (const username of ['student1', 'teacher1', 'admin']) {
    await logIn(page, username);
    const links = await page.getByRole('navigation').getByRole('link').all();
    const paths = await Promise.all(links.map((link) => link.getAttribute('href')));
    for (const language of ['en', 'vi']) {
      await page.goto(`/${username.replace(/\d/, '')}/setting`);
      await page.getByRole('combobox').selectOption(language);
      for (const path of paths) {
        await page.goto(path!);
        await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
        await expect(page.getByRole('status')).toHaveCount(0);
        await expect(page.getByRole('main').getByRole('alert')).toHaveCount(0);
      }
    }
    await page.getByRole('button', { name: 'Đăng xuất' }).click();
  }
});
