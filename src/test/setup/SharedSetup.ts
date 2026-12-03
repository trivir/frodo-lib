import { RequestFormSkeleton } from '../../api/cloud/iga/IgaRequestFormApi';
import { state } from '../../index';
import * as IgaRequestFormOps from '../../ops/cloud/iga/IgaRequestFormOps';

// Since request forms reference request types, and vice versa, we need to keep this shared function separate so we don't run into circular import dependencies
export async function stageRequestForm(
  form: RequestFormSkeleton,
  createNew = false
) {
  try {
    await IgaRequestFormOps.deleteRequestForm({
      formId: form.id,
      state,
    });
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    // ignore
  } finally {
    if (createNew) {
      await IgaRequestFormOps.importRequestForms({
        importData: {
          requestForm: {
            [form.id]: form,
          },
        },
        state,
      });
    }
  }
}
