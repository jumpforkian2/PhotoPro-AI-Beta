
export interface ProcessedImageResult {
  original: string;
  processed: string;
}

export enum ProcessingStatus {
  IDLE = 'Idle',
  UPLOADING = 'Uploading',
  PROCESSING = 'Processing',
  SUCCESS = 'Success',
  ERROR = 'Error',
}

export const FIXED_PROMPT = "Generate a high-quality studio product photo, preserving all characteristics of the original image, including lighting, angle, color, positioning, contrast, realistic texture, AND SHADOWS, but replace the existing background with pure white.";

// Nano Banana Pro (Gemini 3 Pro Image Preview)
export const MODEL_NAME = 'gemini-3-pro-image-preview';
