import { test, expect } from '@playwright/test';
import { EditorHelper, createEditorHelper } from '../utils/editor-helper';

test.describe('Frontmatter', () => {
  let editor: EditorHelper;

  test.beforeEach(async ({ page }) => {
    editor = createEditorHelper(page);
  });

  test('keeps frontmatter when the body is edited', async () => {
    await editor.load('---\ntitle: Plan\nstatus: draft\n---\n\n# Heading\n\nBody text');
    await editor.type(' more');
    await editor.waitForSync();

    const saved = await editor.getLastUpdateContent();
    expect(saved).toMatch(/^---\ntitle: Plan\nstatus: draft\n---\n/);
    expect(saved).toContain('more');
  });
});
