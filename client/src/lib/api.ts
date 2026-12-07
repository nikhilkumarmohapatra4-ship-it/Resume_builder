import type { Resume } from '../types/resume';

const API_BASE = '/api';

async function requestJson<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${url}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options?.headers || {}),
    },
    ...options,
  });

  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try {
      const errData = await response.json();
      if (errData?.error) message = errData.error;
    } catch {
      // ignore non-json error body
    }
    throw new Error(message);
  }

  return response.json() as Promise<T>;
}

export const resumeApi = {
  async list(): Promise<Resume[]> {
    const data = await requestJson<{ resumes: Resume[] }>('/resumes');
    return data.resumes;
  },

  async getById(id: string): Promise<Resume> {
    const data = await requestJson<{ resume: Resume }>(`/resumes/${id}`);
    return data.resume;
  },

  async create(payload: {
    mode?: 'sample' | 'blank' | 'import';
    title?: string;
    resume?: Partial<Resume>;
  }): Promise<Resume> {
    const data = await requestJson<{ resume: Resume }>('/resumes', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    return data.resume;
  },

  async update(id: string, resume: Resume): Promise<Resume> {
    const data = await requestJson<{ resume: Resume }>(`/resumes/${id}`, {
      method: 'PUT',
      body: JSON.stringify(resume),
    });
    return data.resume;
  },

  async duplicate(id: string): Promise<Resume> {
    const data = await requestJson<{ resume: Resume }>(`/resumes/${id}/duplicate`, {
      method: 'POST',
    });
    return data.resume;
  },

  async remove(id: string): Promise<void> {
    await requestJson<{ deleted: boolean }>(`/resumes/${id}`, {
      method: 'DELETE',
    });
  },

  async downloadPdf(resume: Resume): Promise<void> {
    const response = await fetch(`${API_BASE}/export/pdf`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(resume),
    });

    if (!response.ok) {
      let message = `PDF export failed (${response.status})`;
      try {
        const errData = await response.json();
        if (errData?.error) message = errData.error;
      } catch {
        // ignore
      }
      throw new Error(message);
    }

    const blob = await response.blob();
    const disposition = response.headers.get('Content-Disposition') || '';
    const match = disposition.match(/filename="([^"]+)"/);
    const filename =
      match?.[1] ||
      `${(resume.personalInfo?.fullName || resume.title || 'resume')
        .replace(/[^a-zA-Z0-9-_ ]+/g, '')
        .replace(/\s+/g, '_')}.pdf`;

    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
  },
};
